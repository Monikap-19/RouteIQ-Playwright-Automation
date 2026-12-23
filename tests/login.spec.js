const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../Pages/LoginPage');

const ORG = 'MAH-LOGIX';
const EMAIL = 'testingteamkiaq@gmail.com';
const PASS = 'Testing@123456';

const positive = [
  ['valid details', ORG, EMAIL, PASS],
  ['email in capital', ORG, EMAIL.toUpperCase(), PASS],
  ['org code small letter', ORG.toLowerCase(), EMAIL, PASS],
];

const negative = [
  ['unregistered email', ORG, 'wronguser@gmail.com', PASS],
  ['email without @', ORG, 'testingteamkiaqgmail.com', PASS],
  ['email without domain', ORG, 'testingteamkiaq@', PASS],
  ['wrong password', ORG, EMAIL, 'Wrong@123'],
  ['password small letter', ORG, EMAIL, 'testing@123456'],
  ['short password', ORG, EMAIL, 'Te@1'],
  ['empty email', ORG, '', PASS],
  ['empty password', ORG, EMAIL, ''],
  ['all fields empty', '', '', ''],
];

// Known defect: any organization code is accepted, so these are expected to FAIL
const orgDefect = [
  ['numbers only', '12345'],
  ['wrong text', 'WRONG-CODE'],
  ['special characters', '@#$%'],
  ['empty', ''],
];

let login;

test.beforeEach(async ({ page }) => {
  login = new LoginPage(page);
  await login.openAndLogout();
});

//Continue with SSO 

test('SSO - Continue with SSO opens Google sign in @positive @sso', async ({ page }) => {
  await expect(login.ssoButton).toBeEnabled();
  await login.clickSSO();
  await expect(page).toHaveURL(/accounts\.google\.com/);
});

test('SSO - unregistered Google account shows error @negative @sso', async ({ page, headless }) => {
  test.skip(headless, 'run with --headed, the Google account is selected by hand');
  test.setTimeout(180000);

  await login.clickSSO();

  // select the Google account by hand in the browser (waits up to 2 minutes)
  await page.waitForURL(/sso\/callback/, { timeout: 120000 });

  await expect(login.ssoError).toHaveText('No RouteIQ account found for this email. Contact your admin.');
  await login.backToLogin.click();
  await expect(login.signIn).toHaveText(/Sign in/);
});

test('SSO - Support link should open the support page @negative @sso @defect', async () => {
  const supportPage = await login.openSupport();
  // Known defect: Support goes back to the login page, so this is expected to FAIL
  expect(await login.isLoginPageShown(supportPage)).toBe(false);
});

// ---------- Normal login ----------

for (const [name, org, email, pass] of positive) {
  test(`Positive - ${name} @positive`, async () => {
    await login.login(org, email, pass);
    expect(await login.isLoginPageClosed()).toBe(true);
  });
}

test('Positive - correct details after a wrong password @positive', async () => {
  await login.login(ORG, EMAIL, 'Wrong@123');
  expect(await login.isLoginPageClosed()).toBe(false);
  await login.login(ORG, EMAIL, PASS);
  expect(await login.isLoginPageClosed()).toBe(true);
});

for (const [name, org, email, pass] of negative) {
  test(`Negative - ${name} @negative`, async () => {
    await login.login(org, email, pass);
    expect(await login.isLoginPageClosed()).toBe(false);
  });
}

for (const [name, org] of orgDefect) {
  test(`Negative organization code - ${name} @negative @defect`, async () => {
    await login.login(org, EMAIL, PASS);
    expect(await login.isLoginPageClosed()).toBe(false);
  });
}

