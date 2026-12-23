# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> After login >> Dashboard >> Fleet Management >> Positive - fleet page opens @positive
- Location: tests\fleet.spec.js:120:7

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByText('Fleet Management', { exact: true }).first()

```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | class FleetPage {
  4  |   constructor(page) {
  5  |     this.page = page;
  6  | 
  7  |     // hub page
  8  |     this.hubTitle = page.getByText('Select operational hub');
  9  |     this.bhiwandiHub = page.getByText('Bhiwandi central hub').first();
  10 |     this.pallavaramHub = page.getByText('Pallavaram', { exact: true });
  11 |     this.launchButton = page.getByRole('button', { name: /Launch Operations Dashboard/ });
  12 | 
  13 |     this.retryHubs = page.getByRole('button', { name: 'Retry loading hubs' });
  14 | 
  15 |     // onboarding
  16 |     this.onboardingMenu = page.getByText(/^Onbo(a)?rding$/);
  17 |     this.orgName = this.box('Organization name');
  18 |     this.continueButton = page.getByRole('button', { name: /^Continue/ });
  19 |     this.usersButton = page.getByRole('button', { name: /Continue to Users/ });
  20 |     this.smsCheckbox = page.getByRole('checkbox').last();
  21 |     this.rolesButton = page.getByRole('button', { name: /Continue to roles/ });
  22 |     this.confirmButton = page.getByRole('button', { name: /Confirm Roles/ });
  23 |     this.completeTitle = page.getByText('Organization Onboarding Complete');
  24 |     this.dashboardButton = page.getByRole('button', { name: /Enter Operations Dashboard/ });
  25 | 
  26 |     // fleet page
  27 |     this.fleetMenu = page.getByText('Fleet Management', { exact: true }).first();
  28 |     this.addButton = page.getByRole('button', { name: /Add vehicle/ });
  29 |     this.filterBox = page.getByPlaceholder(/Filter vehicle/);
  30 | 
  31 |     // add vehicle popup
  32 |     this.popupTitle = page.getByText('Add new fleet vehicle');
  33 |     this.regNumber = this.box(/registration number/i);
  34 |     this.model = this.box(/make & model/i);
  35 |     this.diesel = page.getByRole('button', { name: 'Diesel' });
  36 |     this.payload = this.box(/payload capacity/i);
  37 |     this.volume = this.box(/volumetric capacity/i);
  38 |     this.bodyType = this.box(/body type/i, 'select');
  39 |     this.obdUnit = this.box(/OBD-II telematics unit/i);
  40 |     this.homeTerminal = this.box(/home terminal node/i, 'select');
  41 |     this.registerButton = page.getByRole('button', { name: /Register/ });
  42 |     this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
  43 |   }
  44 | 
  45 |   // the box that comes after a label
  46 |   box(label, tag = 'input') {
  47 |     return this.page.getByText(label).first().locator(`xpath=following::${tag}[1]`);
  48 |   }
  49 | 
  50 |   // wait patiently until the hubs are loaded
  51 |   async waitForHubs() {
  52 |     for (let i = 0; i < 3; i++) {
  53 |       try {
  54 |         await this.bhiwandiHub.waitFor({ timeout: 30000 });
  55 |         return;
  56 |       } catch (error) {
  57 |         if (await this.retryHubs.isVisible()) await this.retryHubs.click();
  58 |       }
  59 |     }
  60 |     await expect(this.bhiwandiHub).toHaveText('Bhiwandi central hub');
  61 |   }
  62 | 
  63 |   async selectHub() {
  64 |     await this.bhiwandiHub.click(); // selects the radio button
  65 |     await this.launchButton.click();
  66 |   }
  67 | 
  68 |   async openFleet() {
> 69 |     await this.fleetMenu.click();
     |                          ^ Error: locator.click: Target page, context or browser has been closed
  70 |     await this.addButton.waitFor();
  71 |   }
  72 | 
  73 |   async fillVehicle(data) {
  74 |     await this.addButton.click();
  75 |     await this.regNumber.fill(data.reg);
  76 |     await this.model.fill(data.model);
  77 |     await this.diesel.click();
  78 |     await this.payload.fill(data.payload);
  79 |     await this.volume.fill(data.volume);
  80 |     await this.bodyType.selectOption({ label: 'Dry Van' });
  81 |     await this.obdUnit.fill(data.obd);
  82 |   }
  83 | 
  84 |   async register() {
  85 |     // force: a disabled button should not stop the test
  86 |     await this.registerButton.click({ force: true });
  87 |   }
  88 | }
  89 | 
  90 | module.exports = { FleetPage };
```