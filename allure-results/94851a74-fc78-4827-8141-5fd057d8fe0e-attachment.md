# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Negative organization code - numbers only @negative @defect
- Location: tests\login.spec.js:93:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: false
Received: true
```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: /auth/login
      - generic [ref=e19]:
        - paragraph [ref=e20]: Signed in ad TestingTeam
        - button "Signed out" [ref=e21] [cursor=pointer]
  - generic [ref=e22]:
    - region "Notifications Alt+T":
      - alert [ref=e24]:
        - text: Unable to load organization hubs.
        - button "close" [ref=e28] [cursor=pointer]
        - progressbar "notification timer" [ref=e33]
    - generic [ref=e34]:
      - heading "Select operational hub" [level=1] [ref=e35]
      - paragraph [ref=e36]: Choose your primary dispatch hub
    - generic [ref=e37]:
      - paragraph [ref=e38]: There is no Hub's Available in this Organization
      - generic [ref=e39]:
        - button "Retry loading hubs" [ref=e40] [cursor=pointer]
        - button "Back to Login" [ref=e41] [cursor=pointer]
  - generic [ref=e42]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e43] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e44] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const { LoginPage } = require('../Pages/LoginPage');
  3  | 
  4  | const ORG = 'MAH-LOGIX';
  5  | const EMAIL = 'testingteamkiaq@gmail.com';
  6  | const PASS = 'Testing@123456';
  7  | 
  8  | const positive = [
  9  |   ['valid details', ORG, EMAIL, PASS],
  10 |   ['email in capital', ORG, EMAIL.toUpperCase(), PASS],
  11 |   ['org code small letter', ORG.toLowerCase(), EMAIL, PASS],
  12 | ];
  13 | 
  14 | const negative = [
  15 |   ['unregistered email', ORG, 'wronguser@gmail.com', PASS],
  16 |   ['email without @', ORG, 'testingteamkiaqgmail.com', PASS],
  17 |   ['email without domain', ORG, 'testingteamkiaq@', PASS],
  18 |   ['wrong password', ORG, EMAIL, 'Wrong@123'],
  19 |   ['password small letter', ORG, EMAIL, 'testing@123456'],
  20 |   ['short password', ORG, EMAIL, 'Te@1'],
  21 |   ['empty email', ORG, '', PASS],
  22 |   ['empty password', ORG, EMAIL, ''],
  23 |   ['all fields empty', '', '', ''],
  24 | ];
  25 | 
  26 | // Known defect: any organization code is accepted, so these are expected to FAIL
  27 | const orgDefect = [
  28 |   ['numbers only', '12345'],
  29 |   ['wrong text', 'WRONG-CODE'],
  30 |   ['special characters', '@#$%'],
  31 |   ['empty', ''],
  32 | ];
  33 | 
  34 | let login;
  35 | 
  36 | test.beforeEach(async ({ page }) => {
  37 |   login = new LoginPage(page);
  38 |   await login.openAndLogout();
  39 | });
  40 | 
  41 | // ---------- Continue with SSO (runs before the normal login tests) ----------
  42 | 
  43 | test('SSO - Continue with SSO opens Google sign in @positive @sso', async ({ page }) => {
  44 |   await expect(login.ssoButton).toBeEnabled();
  45 |   await login.clickSSO();
  46 |   await expect(page).toHaveURL(/accounts\.google\.com/);
  47 | });
  48 | 
  49 | test('SSO - unregistered Google account shows error @negative @sso', async ({ page, headless }) => {
  50 |   test.skip(headless, 'run with --headed, the Google account is selected by hand');
  51 |   test.setTimeout(180000);
  52 | 
  53 |   await login.clickSSO();
  54 | 
  55 |   // select the Google account by hand in the browser (waits up to 2 minutes)
  56 |   await page.waitForURL(/sso\/callback/, { timeout: 120000 });
  57 | 
  58 |   await expect(login.ssoError).toHaveText('No RouteIQ account found for this email. Contact your admin.');
  59 |   await login.backToLogin.click();
  60 |   await expect(login.signIn).toHaveText(/Sign in/);
  61 | });
  62 | 
  63 | test('SSO - Support link should open the support page @negative @sso @defect', async () => {
  64 |   const supportPage = await login.openSupport();
  65 |   // Known defect: Support goes back to the login page, so this is expected to FAIL
  66 |   expect(await login.isLoginPageShown(supportPage)).toBe(false);
  67 | });
  68 | 
  69 | // ---------- Normal login ----------
  70 | 
  71 | for (const [name, org, email, pass] of positive) {
  72 |   test(`Positive - ${name} @positive`, async () => {
  73 |     await login.login(org, email, pass);
  74 |     expect(await login.isLoginPageClosed()).toBe(true);
  75 |   });
  76 | }
  77 | 
  78 | test('Positive - correct details after a wrong password @positive', async () => {
  79 |   await login.login(ORG, EMAIL, 'Wrong@123');
  80 |   expect(await login.isLoginPageClosed()).toBe(false);
  81 |   await login.login(ORG, EMAIL, PASS);
  82 |   expect(await login.isLoginPageClosed()).toBe(true);
  83 | });
  84 | 
  85 | for (const [name, org, email, pass] of negative) {
  86 |   test(`Negative - ${name} @negative`, async () => {
  87 |     await login.login(org, email, pass);
  88 |     expect(await login.isLoginPageClosed()).toBe(false);
  89 |   });
  90 | }
  91 | 
  92 | for (const [name, org] of orgDefect) {
  93 |   test(`Negative organization code - ${name} @negative @defect`, async () => {
  94 |     await login.login(org, EMAIL, PASS);
> 95 |     expect(await login.isLoginPageClosed()).toBe(false);
     |                                             ^ Error: expect(received).toBe(expected) // Object.is equality
  96 |   });
  97 | }
  98 | 
  99 | 
```