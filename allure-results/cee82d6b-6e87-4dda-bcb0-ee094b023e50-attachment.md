# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> SSO - unregistered Google account shows error @negative @sso
- Location: tests\login.spec.js:49:1

# Error details

```
TimeoutError: page.waitForURL: Timeout 120000ms exceeded.
=========================== logs ===========================
waiting for navigation until "load"
  navigated to "https://accounts.google.com/v3/signin/identifier?opparams=%253F&dsh=S137030964%3A1798006375893435&client_id=741935346793-n5qqjgatrhm9mf57vra0016rpt06pt4a.apps.googleusercontent.com&code_challenge=Eo7pkjtURVxLN5xZcDxBhWYPJxsVHWKAyNQrn-bCMcQ&code_challenge_method=S256&nonce=j1FetTVxlUY3sJ1FHpUwpEb9lrCbDkKC4Orx_k0EDlI&o2v=2&prompt=select_account&redirect_uri=https%3A%2F%2Fdpi2n8geyjp6x.cloudfront.net%2Fapi%2Fauth%2Fsso%2Fgoogle%2Fcallback&response_type=code&scope=openid+email+profile&service=lso&state=9QmJWxIzJ3AbQQu2EW9EhT-cVBFymPvlo99afTKHH5I&flowName=GeneralOAuthFlow&continue=https%3A%2F%2Faccounts.google.com%2Fsignin%2Foauth%2Fv3%2Fconsent%3Fauthuser%3Dunknown%26part%3DAJi8hAPQc9iRoG8cH9gkNd3Zsey5bl8AaQe3cJvz_rImpOCBOUwmYwqKs8dld-F24wWCWGsfaea5PNKMWGjngX5XzT1zVyUybphO2pTpC4wV1yxYkCFRu16X5olNal__JDY4hBx5SpFORnsVzkjJKN9j6Jr2RDPkIIXYMkwRcGHigrdLw5f3WkO7YJvSUnRyksNB551lP2TF9N4wmSceWr-Il1SRGG3w-6y7zXhsCf08Ttl7gy43ansJHxsC49R6xrVEqerz9c1Zq7_5Z3T5_iEVynI21yyzKG-LBb_h5EiaEsbvz5iLub8tunnxkD100Wf6YwQK0O5VoxEQ4tKYt5oStnTRqfzO069noBiJnWF6rKGvG6jRdkZn0eUhw5YyRyU3QCsRhra9vL331JN7tAkWCSeSPFqEvxcEDwMTIu_vzNYFLcJTqFoEaVFduhYMYG7BkcoS641zdoWO88urXUWfjnmBPIPer-T2zwDfldJ5NRvAZuznIwo%26flowName%3DGeneralOAuthFlow%26as%3DS137030964%253A1798006375893435%26client_id%3D741935346793-n5qqjgatrhm9mf57vra0016rpt06pt4a.apps.googleusercontent.com%26requestPath%3D%252Fsignin%252Foauth%252Fv3%252Fconsent%23&app_domain=https%3A%2F%2Fdpi2n8geyjp6x.cloudfront.net&rart=ANgoxccC41bGxOriOGuIo39WlKu6bm1Q8_QUagmecIOLDmU8C3cVRM1nGo-DrQjSxrUqRoPqJY8NHhwUfUvi6P0wXF8KuNpaseq5XUJSo9O8865yyoh2iDo"
============================================================
```

# Page snapshot

```yaml
- generic [ref=f1e1]:
  - generic [ref=f1e3]:
    - generic [ref=f1e4]:
      - generic [aria-hidden] [ref=f1e6]:
        - generic [ref=f1e7]: Loading
        - progressbar [aria-hidden] [ref=f1e8]
      - main [ref=f1e15]:
        - generic [ref=f1e16]:
          - generic [ref=f1e17]: Sign in with Google
          - generic [ref=f1e23]:
            - heading "Sign in" [level=1] [ref=f1e24]
            - generic [ref=f1e26]:
              - text: to continue to
              - button "dpi2n8geyjp6x.cloudfront.net" [ref=f1e27] [cursor=pointer]
        - generic [ref=f1e35]:
          - generic [ref=f1e40]:
            - textbox "Email or phone" [active] [ref=f1e41]
            - generic [aria-hidden]: Email or phone
          - button "Forgot email?" [ref=f1e45] [cursor=pointer]
        - generic [ref=f1e47]:
          - button "Next" [ref=f1e51]
          - button "Create account" [ref=f1e59]
    - contentinfo [ref=f1e66]:
      - combobox "Change language English (United States)" [ref=f1e70] [cursor=pointer]:
        - generic [aria-hidden]:
          - generic: English (United States)
      - list [ref=f1e72]:
        - listitem [ref=f1e73]:
          - link "Open Google Account Help Center (external, opens in a new window)" [ref=f1e74] [cursor=pointer]:
            - /url: https://support.google.com/accounts?hl=en-US&p=account_iph
            - text: Help
        - listitem [ref=f1e75]:
          - link "Privacy Policy (external, opens in a new window)" [ref=f1e76] [cursor=pointer]:
            - /url: /TOS?loc=IN&hl=en-US&privacy=true
            - text: Privacy
        - listitem [ref=f1e77]:
          - link "Google Terms of Service (external, opens in a new window)" [ref=f1e78] [cursor=pointer]:
            - /url: /TOS?loc=IN&hl=en-US
            - text: Terms
  - iframe [ref=f1e79]:
    - /baseURI: https://accounts.youtube.com/accounts/CheckConnection?pmpo=https%3A%2F%2Faccounts.google.com&v=-1288225745&timestamp=1798006383753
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
  41 | //Continue with SSO 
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
     |              ^ TimeoutError: page.waitForURL: Timeout 120000ms exceeded.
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