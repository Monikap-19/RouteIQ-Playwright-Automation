const { expect } = require('@playwright/test');

class FleetPage {
  constructor(page) {
    this.page = page;
    const button = (name) => page.getByRole('button', { name });
    // field or dropdown that comes just after a label
    const after = (label, tag = 'input') => page.getByText(label).locator('xpath=following::' + tag + '[1]');

    // hub
    this.hubTitle = page.getByText('Select operational hub');
    this.hubName = page.getByText('Bhiwandi central hub').first();
    this.launchButton = button(/Launch Operations Dashboard/);

    // onboarding (the app menu spelling is "Onbording")
    this.onboardingMenu = page.getByText(/^Onboa?rding$/i);
    this.smsCheckbox = page.getByRole('checkbox', { name: /SMS/i });
    this.dashboardButton = button(/Enter Operations Dashboard/);
    this.nextButton = button(/^Continue\s*(→|arrow_forward)?$/)
      .or(button(/Continue to Users/))
      .or(button(/Continue to roles/i))
      .or(button(/Confirm Roles/))
      .or(this.dashboardButton);

    // fleet list
    this.fleetMenu = page.getByText('Fleet Management', { exact: true }).first();
    this.addButton = button(/Add vehicle/);
    this.rows = page.getByRole('checkbox'); // one for each vehicle
    this.filterBox = page.getByPlaceholder(/Filter vehicle/);
    this.zone = page.locator('select').filter({ hasText: 'Hub Zones' });
    this.powertrain = page.locator('select').filter({ hasText: 'Powertrains' });
    this.exportButton = button(/Export CSV/);

    // side panel
    this.viewAll = page.getByText('View All', { exact: true });
    this.telematics = page.getByText('View Telematics');
    this.assignDispatch = button(/Assign Dispatch/);

    // add vehicle popup
    this.popupTitle = page.getByText('Add new fleet vehicle');
    this.reg = page.getByPlaceholder('MH-04-JK-5512');
    this.model = page.getByPlaceholder('Eicher Pro 2049');
    this.obd = page.getByPlaceholder('OBD-IN-88914-B');
    this.payload = after(/payload capacity/i);
    this.volume = after(/volumetric capacity/i);
    this.odometer = after(/initial odometer/i);
    this.fuel = after(/fuel calibration/i);
    this.bodyType = after(/body type/i, 'select');
    this.homeNode = after(/home terminal node/i, 'select');
    this.driver = after(/assigned primary driver/i, 'select');
    this.corridor = page.locator('select').filter({ hasText: 'Add corridor' });
    this.registerButton = button(/Register & activate/);
    this.cancelButton = button('Cancel');
  }

  async scrollClick(element) {
    await element.scrollIntoViewIfNeeded();
    await element.click();
  }

  async selectHub() {
    await this.page.waitForTimeout(3000); // hub list loads slowly
    await this.hubName.click();
    await this.page.waitForTimeout(2000);
    await this.launchButton.click();
  }

  // clicks Continue on each pending page, till the dashboard button comes
  async finishOnboarding() {
    for (let i = 0; i < 6; i++) {
      const next = this.nextButton.first();
      await expect(next).toBeVisible({ timeout: 30000 });
      await this.page.waitForTimeout(2000);
      if (await this.dashboardButton.isVisible()) return;
      if (await this.smsCheckbox.isVisible()) await this.smsCheckbox.uncheck();
      await this.scrollClick(next);
      await this.page.waitForTimeout(3000);
    }
  }

  async openFleet() {
    await this.scrollClick(this.fleetMenu);
    await expect(this.page).toHaveURL(/app\/fleet/);
    await expect(this.rows.first()).toBeVisible({ timeout: 30000 });
  }

  async selectSecondOption(dropdown) {
    if ((await dropdown.locator('option').count()) > 1) await dropdown.selectOption({ index: 1 });
  }

  async fillVehicle(data) {
    await this.addButton.click();
    await this.reg.fill(data.reg);
    await this.model.fill(data.model);
    await this.page.getByRole('button', { name: data.power }).last().click();
    await this.payload.fill(data.payload);
    await this.volume.fill(data.volume);
    await this.obd.fill(data.obd);
    await this.odometer.fill(data.odometer);
    await this.fuel.fill(data.fuel);
  }

  async register() {
    // a disabled button means the app blocked the wrong data
    if (await this.registerButton.isEnabled()) await this.registerButton.click();
    await this.page.waitForTimeout(3000);
  }

  async closePopup() {
    if (await this.popupTitle.isVisible()) await this.cancelButton.click();
  }
}

module.exports = { FleetPage };