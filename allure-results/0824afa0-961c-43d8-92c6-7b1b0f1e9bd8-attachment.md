# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> Negative organization code - special characters @negative @defect
- Location: tests\login.spec.js:63:3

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
    - region "Notifications Alt+T"
    - generic [ref=e23]:
      - heading "Select operational hub" [level=1] [ref=e24]
      - paragraph [ref=e25]: Choose your primary dispatch hub
    - status [ref=e26]: Loading organization hubs...
  - generic [ref=e27]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e28] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e29] [cursor=pointer]:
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
  41 | for (const [name, org, email, pass] of positive) {
  42 |   test(`Positive - ${name} @positive`, async () => {
  43 |     await login.login(org, email, pass);
  44 |     expect(await login.isLoginPageClosed()).toBe(true);
  45 |   });
  46 | }
  47 | 
  48 | test('Positive - correct details after a wrong password @positive', async () => {
  49 |   await login.login(ORG, EMAIL, 'Wrong@123');
  50 |   expect(await login.isLoginPageClosed()).toBe(false);
  51 |   await login.login(ORG, EMAIL, PASS);
  52 |   expect(await login.isLoginPageClosed()).toBe(true);
  53 | });
  54 | 
  55 | for (const [name, org, email, pass] of negative) {
  56 |   test(`Negative - ${name} @negative`, async () => {
  57 |     await login.login(org, email, pass);
  58 |     expect(await login.isLoginPageClosed()).toBe(false);
  59 |   });
  60 | }
  61 | 
  62 | for (const [name, org] of orgDefect) {
  63 |   test(`Negative organization code - ${name} @negative @defect`, async () => {
  64 |     await login.login(org, EMAIL, PASS);
> 65 |     expect(await login.isLoginPageClosed()).toBe(false);
     |                                             ^ Error: expect(received).toBe(expected) // Object.is equality
  66 |   });
  67 | }
```