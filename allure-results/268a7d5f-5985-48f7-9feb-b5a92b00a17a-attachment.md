# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.js >> SSO - Support link should open the support page @negative @sso @defect
- Location: tests\login.spec.js:63:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('span.text-secondary-foreground.sm\\:inline-block')
    - locator resolved to <span class="text-secondary-foreground hidden sm:inline-block">…</span>
  - attempting click action
    - waiting for element to be visible, enabled and stable

```

# Test source

```ts
  1  | class LoginPage {
  2  |   constructor(page) {
  3  |     this.page = page;
  4  |     this.profileArrow = page.locator('span.text-secondary-foreground.sm\\:inline-block');
  5  |     this.logoutButton = page.getByRole('button', { name: 'Logout', exact: true });
  6  |     this.yesLogout = page.getByRole('button', { name: 'Yes, Logout' });
  7  |     this.orgCode = page.locator("input[autocomplete='organization']");
  8  |     this.email = page.locator('#email');
  9  |     this.password = page.locator('#password');
  10 |     this.signIn = page.locator("button[type='submit']");
  11 |     // SSO
  12 |     this.ssoButton = page.getByText('Continue with SSO');
  13 |     this.ssoError = page.getByText('No RouteIQ account found');
  14 |     this.backToLogin = page.getByText('Back to login');
  15 |     this.supportLink = page.getByRole('link', { name: 'Support' });
  16 |   }
  17 | 
  18 |   // open the app and logout first
  19 |   async openAndLogout() {
  20 |     await this.page.goto('https://dpi2n8geyjp6x.cloudfront.net/');
> 21 |     await this.profileArrow.click();
     |                             ^ Error: locator.click: Target page, context or browser has been closed
  22 |     await this.logoutButton.click();
  23 |     await this.yesLogout.click();
  24 |   }
  25 | 
  26 |   async login(org, email, password) {
  27 |     await this.orgCode.fill(org);
  28 |     await this.email.fill(email);
  29 |     await this.password.fill(password);
  30 |     // force: a disabled button should not stop the test
  31 |     await this.signIn.click({ force: true });
  32 |   }
  33 | 
  34 |   async clickSSO() {
  35 |     await this.ssoButton.click();
  36 |   }
  37 | 
  38 |   // click Support and return the page that opens (new tab or same tab)
  39 |   async openSupport() {
  40 |     const newTab = this.page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
  41 |     await this.supportLink.click();
  42 |     const target = (await newTab) || this.page;
  43 |     await target.waitForLoadState();
  44 |     return target;
  45 |   }
  46 | 
  47 |   // true if this page shows the login password box within 10 seconds
  48 |   async isLoginPageShown(target) {
  49 |     try {
  50 |       await target.locator('#password').waitFor({ state: 'visible', timeout: 10000 });
  51 |       return true;
  52 |     } catch (error) {
  53 |       if (error.name !== 'TimeoutError') throw error;
  54 |       return false;
  55 |     }
  56 |   }
  57 | 
  58 |   // true if the password box disappears within 10 seconds
  59 |   async isLoginPageClosed() {
  60 |     try {
  61 |       await this.password.waitFor({ state: 'hidden', timeout: 10000 });
  62 |       return true;
  63 |     } catch (error) {
  64 |       if (error.name !== 'TimeoutError') throw error;
  65 |       return false;
  66 |     }
  67 |   }
  68 | }
  69 | 
  70 | module.exports = { LoginPage };
```