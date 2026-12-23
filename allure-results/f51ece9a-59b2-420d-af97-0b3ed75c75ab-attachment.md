# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> After login >> Dashboard >> Fleet Management >> Positive - fleet page opens @positive
- Location: tests\fleet.spec.js:112:7

# Error details

```
ReferenceError: config is not defined
```

```
TimeoutError: locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: /Launch Operations Dashboard/ })

```

```
Error: locator.click: Test ended.
Call log:
  - waiting for getByText('Fleet Management', { exact: true }).first()

```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: ""
      - link "Support" [ref=e20] [cursor=pointer]:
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
  1  | class FleetPage {
  2  |   constructor(page) {
  3  |     this.page = page;
  4  | 
  5  |     // hub page
  6  |     this.hubTitle = page.getByRole('heading', { name: 'Select operational hub' });
  7  |     this.bhiwandiHub = page.getByText('Bhiwandi central hub').first();
  8  |     this.pallavaramHub = page.getByText('Pallavaram', { exact: true });
  9  |     this.launchButton = page.getByRole('button', { name: /Launch Operations Dashboard/ });
  10 | 
  11 |     // onboarding
  12 |     this.onboardingMenu = page.getByText(/^Onbo(a)?rding$/);
  13 |     this.orgName = this.box('Organization name');
  14 |     this.continueButton = page.getByRole('button', { name: /^Continue/ });
  15 |     this.usersButton = page.getByRole('button', { name: /Continue to Users/ });
  16 |     this.smsCheckbox = page.getByRole('checkbox').last();
  17 |     this.rolesButton = page.getByRole('button', { name: /Continue to roles/ });
  18 |     this.confirmButton = page.getByRole('button', { name: /Confirm Roles/ });
  19 |     this.completeTitle = page.getByText('Organization Onboarding Complete');
  20 |     this.dashboardButton = page.getByRole('button', { name: /Enter Operations Dashboard/ });
  21 | 
  22 |     // fleet page
  23 |     this.fleetMenu = page.getByText('Fleet Management', { exact: true }).first();
  24 |     this.addButton = page.getByRole('button', { name: /Add vehicle/ });
  25 |     this.filterBox = page.getByPlaceholder(/Filter vehicle/);
  26 | 
  27 |     // add vehicle popup
  28 |     this.popupTitle = page.getByText('Add new fleet vehicle');
  29 |     this.regNumber = this.box(/registration number/i);
  30 |     this.model = this.box(/make & model/i);
  31 |     this.diesel = page.getByRole('button', { name: 'Diesel' });
  32 |     this.payload = this.box(/payload capacity/i);
  33 |     this.volume = this.box(/volumetric capacity/i);
  34 |     this.bodyType = this.box(/body type/i, 'select');
  35 |     this.obdUnit = this.box(/OBD-II telematics unit/i);
  36 |     this.homeTerminal = this.box(/home terminal node/i, 'select');
  37 |     this.registerButton = page.getByRole('button', { name: /Register/ });
  38 |     this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
  39 |   }
  40 | 
  41 |   // the box that comes after a label
  42 |   box(label, tag = 'input') {
  43 |     return this.page.getByText(label).first().locator(`xpath=following::${tag}[1]`);
  44 |   }
  45 | 
  46 |   async selectHub() {
  47 |     await this.bhiwandiHub.click();
  48 |     await this.launchButton.click();
  49 |   }
  50 | 
  51 |   async openFleet() {
> 52 |     await this.fleetMenu.click();
     |                          ^ Error: locator.click: Test ended.
  53 |     await this.addButton.waitFor();
  54 |   }
  55 | 
  56 |   async fillVehicle(data) {
  57 |     await this.addButton.click();
  58 |     await this.regNumber.fill(data.reg);
  59 |     await this.model.fill(data.model);
  60 |     await this.diesel.click();
  61 |     await this.payload.fill(data.payload);
  62 |     await this.volume.fill(data.volume);
  63 |     await this.bodyType.selectOption({ label: 'Dry Van' });
  64 |     await this.obdUnit.fill(data.obd);
  65 |   }
  66 | 
  67 |   async register() {
  68 |     // force: a disabled button should not stop the test
  69 |     await this.registerButton.click({ force: true });
  70 |   }
  71 | }
  72 | 
  73 | module.exports = { FleetPage };
```