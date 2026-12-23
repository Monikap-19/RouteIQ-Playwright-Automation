const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../Pages/LoginPage');
const { FleetPage } = require('../Pages/FleetPage');

const config = {
  org: 'MAH-LOGIX',
  email: 'testingteamkiaq@gmail.com',
  password: 'Testing@123456',
};

const vehicle = (change = {}) => ({
  reg: 'TN-10-ZZ-' + String(Date.now()).slice(-4),
  model: 'Tata ACE', power: 'Diesel', payload: '1000', volume: '10',
  obd: 'OBD-IN-88914-B', odometer: '0', fuel: '100',
  ...change,
});

// must NOT be saved
const negativeCases = [
  ['empty registration number', { reg: '' }],
  ['empty make and model', { model: '' }],
  ['empty OBD unit', { obd: '' }],
  ['zero payload and volume', { payload: '0', volume: '0' }],
  ['special characters in model', { model: '@&@' }],
  ['only numbers in model', { model: '11232221221' }],
  ['negative odometer', { odometer: '-5' }],
  ['fuel above 100', { fuel: '150' }],
];

// no * mark, so these MUST be saved
const positiveCases = [
  ['empty payload', { payload: '' }],
  ['empty volume', { volume: '' }],
  ['empty odometer', { odometer: '' }],
  ['CNG vehicle', { power: 'CNG' }],
  ['Electric vehicle', { power: /Electric/ }],
];

test.use({ actionTimeout: 30000 });

// one logout, one login. expect.soft = note the failure and continue
test('RouteIQ Fleet full flow', async ({ page }) => {
  test.setTimeout(900000);
  const login = new LoginPage(page);
  const fleet = new FleetPage(page);
  const slow = { timeout: 30000 };

  await test.step('1 Logout', async () => {
    await login.openAndLogout();
    await expect(login.signIn).toBeEnabled();
  });

  await test.step('2 Login', async () => {
    await login.login(config.org, config.email, config.password);
    await expect(fleet.hubTitle).toBeVisible(slow);
  });

  await test.step('3 Select hub', async () => {
    await fleet.selectHub();
    await expect(page).toHaveURL(/\/(app|auth\/onboarding)/, slow);
  });

  await test.step('4 Onboarding - 4 pages', async () => {
    await page.waitForTimeout(3000);
    if (!page.url().includes('/onboarding')) await fleet.scrollClick(fleet.onboardingMenu);
    await fleet.finishOnboarding();
  });

  await test.step('5 Dashboard', async () => {
    await fleet.scrollClick(fleet.dashboardButton);
    await expect(page).toHaveURL(/\/app/, slow);
    await fleet.openFleet();
  });

  await test.step('6 Status tabs', async () => {
    for (const name of ['All', 'Available', 'Assigned', 'On route', 'Delayed', 'Maintenance', 'Offline']) {
      const tab = page.getByRole('button', { name: new RegExp('^' + name + '\\s*\\d+') });
      const count = Number((await tab.innerText()).match(/\d+/)[0]);
      await tab.click();
      await page.waitForTimeout(1000);
      if (count === 0) await expect.soft(fleet.rows, name).toHaveCount(0);
      else await expect.soft(fleet.rows, name).not.toHaveCount(0);
    }
    await page.getByRole('button', { name: /^All\s*\d+/ }).click();
  });

  await test.step('7 Zone and Powertrain dropdowns', async () => {
    for (const dropdown of [fleet.zone, fleet.powertrain]) {
      const count = await dropdown.locator('option').count();
      for (let i = 0; i < count; i++) {
        await dropdown.selectOption({ index: i });
        await page.waitForTimeout(1000);
      }
      await dropdown.selectOption({ index: 0 });
    }
  });

  await test.step('8 Filter - positive and negative', async () => {
    const pattern = /[A-Z]{2}-\d{2}-[A-Z]{1,3}-\d{4}/;
    const reg = (await page.getByText(pattern).first().innerText()).match(pattern)[0];
    const found = page.getByText(reg, { exact: true });

    await fleet.filterBox.fill(reg);
    await expect.soft(found, 'correct number').toHaveCount(1);
    await fleet.filterBox.fill(reg.toLowerCase());
    await expect.soft(found, 'small letters').toHaveCount(1);
    await fleet.filterBox.fill('XX-00-XX-0000');
    await expect.soft(fleet.rows, 'wrong number').toHaveCount(0);
    await fleet.filterBox.fill('');
  });

  await test.step('9 Export CSV', async () => {
    const download = page.waitForEvent('download', { timeout: 10000 }).catch(() => null);
    await fleet.exportButton.click();
    expect.soft(await download, 'Export CSV is not working').not.toBeNull();
  });

  await test.step('10 Checkbox - side panel tabs', async () => {
    await fleet.rows.first().click();
    for (const name of [/^Assignments/, /^Maintenance$/, /^Details$/]) {
      // last() = the tab in the side panel, not the status tab
      const tab = page.getByText(name).last();
      await expect.soft(tab).toBeVisible();
      await tab.click();
      await page.waitForTimeout(1000);
    }
  });

  await test.step('11 View All', async () => {
    await fleet.scrollClick(fleet.viewAll);
    await page.waitForTimeout(2000);
    await expect.soft(page.getByText(/^Assignments/).last(), 'View All').toBeVisible();
  });

  // click a panel button: the page should move or a popup should open
  for (const [name, button] of [['12 View Telematics', fleet.telematics], ['13 Assign Dispatch', fleet.assignDispatch]]) {
    await test.step(name, async () => {
      await page.reload(); // closes the old panel
      await expect(fleet.rows.first()).toBeVisible(slow);
      await fleet.rows.first().click();
      const oldUrl = page.url();
      await fleet.scrollClick(button);
      await page.waitForTimeout(3000);
      const worked = page.url() !== oldUrl || (await page.getByRole('dialog').count()) > 0;
      expect.soft(worked, name + ' is not working').toBe(true);
      if (!page.url().includes('/app/fleet')) await fleet.openFleet();
    });
  }
  await page.reload();
  await expect(fleet.rows.first()).toBeVisible(slow);

  for (const [name, change] of negativeCases) {
    await test.step('14 Negative - ' + name, async () => {
      await fleet.fillVehicle(vehicle(change));
      await fleet.register();
      await expect.soft(fleet.popupTitle, name + ' got saved').toBeVisible();
      await fleet.closePopup();
    });
  }

  for (const [name, change] of positiveCases) {
    await test.step('15 Positive - ' + name, async () => {
      await fleet.fillVehicle(vehicle(change));
      await fleet.register();
      await expect.soft(fleet.popupTitle, name + ' not saved').toHaveCount(0);
      await fleet.closePopup();
    });
  }

  const data = vehicle();
  await test.step('16 Positive - all fields', async () => {
    await fleet.fillVehicle(data);
    await fleet.bodyType.selectOption({ label: 'Dry Van' });
    await expect.soft(fleet.homeNode, 'Home terminal node is empty').toHaveValue(/.+/);
    await fleet.selectSecondOption(fleet.driver);
    await fleet.selectSecondOption(fleet.corridor);
    await fleet.register();
    await expect.soft(fleet.popupTitle, 'vehicle not saved').toHaveCount(0);
    await fleet.closePopup();
    await fleet.filterBox.fill(data.reg);
    await expect.soft(page.getByText(data.reg, { exact: true })).toHaveCount(1);
    await fleet.filterBox.fill('');
  });

  await test.step('17 Negative - duplicate number', async () => {
    await fleet.fillVehicle(vehicle({ reg: data.reg }));
    await fleet.register();
    await expect.soft(fleet.popupTitle, 'duplicate got saved').toBeVisible();
    await fleet.closePopup();
  });

  await test.step('18 Negative - cancel should not save', async () => {
    const cancelled = vehicle({ reg: 'TN-12-CC-' + String(Date.now()).slice(-4) });
    await fleet.fillVehicle(cancelled);
    await fleet.cancelButton.click();
    await fleet.filterBox.fill(cancelled.reg);
    await expect.soft(page.getByText(cancelled.reg, { exact: true })).toHaveCount(0);
    await fleet.filterBox.fill('');
  });
});
