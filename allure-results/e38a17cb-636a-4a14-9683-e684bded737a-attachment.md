# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> SSO - Support link should open the support page @negative @sso @defect
- Location: tests\login.spec.js:63:1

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
        - /url: ""
      - link "Support" [active] [ref=e20] [cursor=pointer]:
        - /url: /auth
  - generic [ref=e24]:
    - region "Notifications Alt+T"
    - generic [ref=e25]:
      - heading "Sign in to RouteIQ" [level=1] [ref=e26]
      - paragraph [ref=e27]: Use your organization credentials
    - generic [ref=e28]:
      - generic [ref=e29]:
        - generic [ref=e30]:
          - text: Organization code
          - generic [aria-hidden] [ref=e31]: "*"
        - textbox "Organization code" [required] [ref=e33]:
          - /placeholder: e.g. MAH-LOGIX
      - generic [ref=e34]:
        - generic [ref=e35]:
          - text: Work email
          - generic [aria-hidden] [ref=e36]: "*"
        - textbox "Work email" [required] [ref=e38]:
          - /placeholder: enter work email
      - generic [ref=e39]:
        - generic [ref=e40]:
          - text: Password
          - generic [aria-hidden] [ref=e41]: "*"
        - generic [ref=e42]:
          - button [ref=e43]
          - textbox "Password" [required] [ref=e47]:
            - /placeholder: Enter password
      - generic [ref=e49]:
        - checkbox [ref=e50] [cursor=pointer]
        - generic [ref=e51]: Remember this device
      - link "Forgot password?" [ref=e53] [cursor=pointer]:
        - /url: /auth/forgot-password
      - button "Sign in" [ref=e54] [cursor=pointer]
      - generic [ref=e58]: OR
      - button "Continue with SSO" [ref=e61] [cursor=pointer]
  - generic [ref=e68]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e69] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e70] [cursor=pointer]:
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
> 66 |   expect(await login.isLoginPageShown(supportPage)).toBe(false);
     |                                                     ^ Error: expect(received).toBe(expected) // Object.is equality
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
  95 |     expect(await login.isLoginPageClosed()).toBe(false);
  96 |   });
  97 | }
  98 | 
  99 | 
```