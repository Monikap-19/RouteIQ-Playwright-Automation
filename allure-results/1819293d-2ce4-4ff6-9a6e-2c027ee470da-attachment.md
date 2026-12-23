# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> SSO - unregistered Google account shows error @negative @sso
- Location: tests\login.spec.js:49:1

# Error details

```
Error: page.waitForURL: Target page, context or browser has been closed
=========================== logs ===========================
waiting for navigation until "load"
  navigated to "https://accounts.google.com/v3/signin/identifier?opparams=%253F&dsh=S906535403%3A1797944476266473&client_id=741935346793-n5qqjgatrhm9mf57vra0016rpt06pt4a.apps.googleusercontent.com&code_challenge=eWKsBNY44HHH89YTrQsiB-bWELpbDBdAYXbQE2ifZ8k&code_challenge_method=S256&nonce=y1L5NPWrRKM4k4pk8hOaVbHfuFk2XLj4KIhw3wmU3Gg&o2v=2&prompt=select_account&redirect_uri=https%3A%2F%2Fdpi2n8geyjp6x.cloudfront.net%2Fapi%2Fauth%2Fsso%2Fgoogle%2Fcallback&response_type=code&scope=openid+email+profile&service=lso&state=0FTMsEovAvzpO2VaiKoxlOFTdAUVSM1j7jW8YERUqK8&flowName=GeneralOAuthFlow&continue=https%3A%2F%2Faccounts.google.com%2Fsignin%2Foauth%2Fv3%2Fconsent%3Fauthuser%3Dunknown%26part%3DAJi8hAPIYM9gHOH3wga_nktQNMy0WY9-hGGvMxfmI8gfSCTQxmv10qn-xCg3FzCW4mLFrnFRKTOWmZL09nrNOsYUugaamluGNIYx0ggShTHpXcIvEYbXukyoHZDliP7M0ZMwjiJ3PYRkY1j1wEZYGZZNfqN_znDe5YnYBAOcQqHrwIkbTRQq56IT-r5xTkwrwT13png-TyXJNmUHJKP_PlqzomOzgYGqP_DUsxOmlJoU-UU7N33EBrzCVdQsauYlNE9xVlZGQd397vVJ-qNkz0ua0FZxGNthpqak1_Yq8AHZ8ajtLT68I1eIxakwW6lY5FZufJTvcPR7IsLxZ8-04BecjHU6kDhyQWmUK57yCYGOAPfFbEzWIzwNRT8fYX7m1sGTm3sEWHkfCXALSmmGFb0CRp5RYhTpJH24grApsLMJYgWXxPm5o25e1fH7jg7IYhCf_7Yq4hQj-7CCNmL2nDxjV6jK5M2Hi9EhXEkbUXH2QxNpOXDtPCA%26flowName%3DGeneralOAuthFlow%26as%3DS906535403%253A1797944476266473%26client_id%3D741935346793-n5qqjgatrhm9mf57vra0016rpt06pt4a.apps.googleusercontent.com%26requestPath%3D%252Fsignin%252Foauth%252Fv3%252Fconsent%23&app_domain=https%3A%2F%2Fdpi2n8geyjp6x.cloudfront.net&rart=ANgoxcdK0AKxIht6w97wHJleZuwyYvf0E9Q1usF50A7hVZ5GQDD4Fqqwfq7TDkZTEnVaZO0Xbtc8ch89Uh7YPaOXdd4iFaP7z7BH3jCmVhmgBAnmSxfceVE"
============================================================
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
> 56 |   await page.waitForURL(/sso\/callback/, { timeout: 120000 });
     |              ^ Error: page.waitForURL: Target page, context or browser has been closed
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
  95 |     expect(await login.isLoginPageClosed()).toBe(false);
  96 |   });
  97 | }
  98 | 
  99 | 
```