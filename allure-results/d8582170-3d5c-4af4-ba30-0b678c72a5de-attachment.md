# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> Negative - panel buttons not shown before selecting a vehicle @negative
- Location: tests\fleet.spec.js:98:1

# Error details

```
ReferenceError: LoginPage is not defined
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | 
  3   | const ORG = 'MAH-LOGIX';
  4   | const EMAIL = 'testingteamkiaq@gmail.com';
  5   | const PASS = 'Testing@123456';
  6   | const REG = /[A-Z]{2}-\d{2}-[A-Z]{2}-\d{4}/;
  7   | 
  8   | let fleet;
  9   | 
  10  | // logout, login, open Fleet Management
  11  | test.beforeEach(async ({ page }) => {
> 12  |   const login = new LoginPage(page);
      |                 ^ ReferenceError: LoginPage is not defined
  13  |   await login.openAndLogout();
  14  |   await login.login(ORG, EMAIL, PASS);
  15  |   fleet = new FleetPage(page);
  16  |   await fleet.openFleet();
  17  |   await expect(page).toHaveURL(/\/app\/fleet/);
  18  | });
  19  | 
  20  | // ---------- Search ----------
  21  | 
  22  | test('Positive - search by registration number @positive', async () => {
  23  |   await expect(fleet.rows.first()).toContainText(REG);
  24  |   const reg = (await fleet.rows.first().innerText()).match(REG)[0];
  25  |   await fleet.search.fill(reg);
  26  |   await expect(fleet.rows).toHaveCount(1);
  27  |   await expect(fleet.rows.first()).toContainText(reg);
  28  | });
  29  | 
  30  | test('Negative - search wrong registration number @negative', async () => {
  31  |   await expect(fleet.rows.first()).toContainText(REG);
  32  |   await fleet.search.fill('ZZ-00-ZZ-0000');
  33  |   await expect(fleet.showing).toHaveText(/of\s*0$/);
  34  | });
  35  | 
  36  | // ---------- Export CSV ----------
  37  | 
  38  | test('Positive - Export CSV downloads a file @positive', async ({ page }) => {
  39  |   await expect(fleet.rows.first()).toContainText(REG);
  40  |   const download = page.waitForEvent('download', { timeout: 10000 });
  41  |   await fleet.exportCsv.click();
  42  |   expect((await download).suggestedFilename()).toMatch(/\.csv$/i);
  43  | });
  44  | 
  45  | test('Negative - Export CSV with no vehicles shows message @negative', async () => {
  46  |   await fleet.offlineTab.click();
  47  |   await fleet.exportCsv.click();
  48  |   await expect(fleet.noExportMessage).toHaveText('No vehicles to export');
  49  | });
  50  | 
  51  | // ---------- Add vehicle ----------
  52  | 
  53  | test('Positive - Home terminal node shows the selected hub @positive', async () => {
  54  |   await fleet.addVehicle.click();
  55  |   await expect(fleet.homeNode.locator('option:checked')).toHaveText(/Bhiwandi/i);
  56  | });
  57  | 
  58  | test('Positive - add vehicle with only * fields @positive', async () => {
  59  |   const n = String(Math.floor(1000 + Math.random() * 9000));
  60  |   await fleet.addVehicle.click();
  61  |   await fleet.fillMandatory(`TN-10-AB-${n}`, 'Tata ACE', `OBD-IN-${n}-B`);
  62  |   await fleet.register.click();
  63  |   // fails if a field without * is also asked
  64  |   await expect(fleet.formTitle).toBeHidden();
  65  | });
  66  | 
  67  | test('Negative - add vehicle with empty * fields @negative', async () => {
  68  |   await fleet.addVehicle.click();
  69  |   // force: a disabled button should not stop the test
  70  |   await fleet.register.click({ force: true });
  71  |   await expect(fleet.formTitle).toHaveText('Add new fleet vehicle');
  72  | });
  73  | 
  74  | test('Negative - Cancel closes the form @negative', async () => {
  75  |   await fleet.addVehicle.click();
  76  |   await fleet.cancel.click();
  77  |   await expect(fleet.formTitle).toHaveCount(0);
  78  | });
  79  | 
  80  | // ---------- View Telematics / Assign Dispatch ----------
  81  | 
  82  | test('Positive - View Telematics opens telematics @positive', async ({ page }) => {
  83  |   await fleet.openFirstVehicle();
  84  |   await expect(fleet.viewTelematics).toHaveText(/View Telematics/);
  85  |   const before = page.url();
  86  |   await fleet.viewTelematics.click();
  87  |   await expect(page).not.toHaveURL(before);
  88  | });
  89  | 
  90  | test('Positive - Assign Dispatch opens dispatch @positive', async ({ page }) => {
  91  |   await fleet.openFirstVehicle();
  92  |   await expect(fleet.assignDispatch).toHaveText(/Assign Dispatch/);
  93  |   const before = page.url();
  94  |   await fleet.assignDispatch.click();
  95  |   await expect(page).not.toHaveURL(before);
  96  | });
  97  | 
  98  | test('Negative - panel buttons not shown before selecting a vehicle @negative', async () => {
  99  |   await expect(fleet.rows.first()).toContainText(REG);
  100 |   await expect(fleet.viewTelematics).toHaveCount(0);
  101 |   await expect(fleet.assignDispatch).toHaveCount(0);
  102 | });
```