class LoginPage {
  constructor(page) {
    this.page = page;
    this.profileArrow = page.locator('span.text-secondary-foreground.sm\\:inline-block');
    this.logoutButton = page.getByRole('button', { name: 'Logout', exact: true });
    this.yesLogout = page.getByRole('button', { name: 'Yes, Logout' });
    this.orgCode = page.locator("input[autocomplete='organization']");
    this.email = page.locator('#email');
    this.password = page.locator('#password');
    this.signIn = page.locator("button[type='submit']");
    // SSO
    this.ssoButton = page.getByText('Continue with SSO');
    this.ssoError = page.getByText('No RouteIQ account found');
    this.backToLogin = page.getByText('Back to login');
    this.supportLink = page.getByRole('link', { name: 'Support' });
  }

  // open the app and logout first
  async openAndLogout() {
    await this.page.goto('https://dpi2n8geyjp6x.cloudfront.net/');
    await this.profileArrow.click();
    await this.logoutButton.click();
    await this.yesLogout.click();
  }

  async login(org, email, password) {
    await this.orgCode.fill(org);
    await this.email.fill(email);
    await this.password.fill(password);
    // force: a disabled button should not stop the test
    await this.signIn.click({ force: true });
  }

  async clickSSO() {
    await this.ssoButton.click();
  }

  // click Support and return the page that opens (new tab or same tab)
  async openSupport() {
    const newTab = this.page.waitForEvent('popup', { timeout: 5000 }).catch(() => null);
    await this.supportLink.click();
    const target = (await newTab) || this.page;
    await target.waitForLoadState();
    return target;
  }

  // true if this page shows the login password box within 10 seconds
  async isLoginPageShown(target) {
    try {
      await target.locator('#password').waitFor({ state: 'visible', timeout: 10000 });
      return true;
    } catch (error) {
      if (error.name !== 'TimeoutError') throw error;
      return false;
    }
  }

  // true if the password box disappears within 10 seconds
  async isLoginPageClosed() {
    try {
      await this.password.waitFor({ state: 'hidden', timeout: 10000 });
      return true;
    } catch (error) {
      if (error.name !== 'TimeoutError') throw error;
      return false;
    }
  }
}

module.exports = { LoginPage };