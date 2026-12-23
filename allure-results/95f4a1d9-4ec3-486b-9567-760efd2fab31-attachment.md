# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> After login >> Positive - both hubs are listed and dashboard opens @positive
- Location: tests\fleet.spec.js:67:3

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/app/
Received string:  "https://dpi2n8geyjp6x.cloudfront.net/auth/onboarding/territories"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    9 × locator resolved to <html lang="en" data-theme="dark">…</html>
      - unexpected value "https://dpi2n8geyjp6x.cloudfront.net/auth/selecthub"
    4 × locator resolved to <html lang="en" data-theme="dark">…</html>
      - unexpected value "https://dpi2n8geyjp6x.cloudfront.net/auth/onboarding/territories"

```

```yaml
- main:
  - region "Notifications Alt+T"
  - link:
    - /url: /auth/login
    - img
    - img
  - navigation:
    - link "Profile":
      - /url: /auth/onboarding
    - link "Fleet":
      - /url: /auth/onboarding/fleet
    - link "Territories":
      - /url: /auth/onboarding/territories
    - link "Integrations":
      - /url: /auth/onboarding/integrations
  - link "Save and exit":
    - /url: /auth
  - img
  - region "Notifications Alt+T"
  - main:
    - complementary:
      - text: Setup progress 3 / 4
      - list:
        - listitem:
          - text: ✓
          - heading "Organization & branches" [level=4]
          - paragraph: Shree Freight Logistics Pvt Ltd
        - listitem:
          - text: ✓
          - heading "Fleet & vehicles" [level=4]
          - paragraph: 88 vehicles configured
        - listitem:
          - text: "3"
          - heading "Users & roles" [level=4]
          - paragraph: Dispatchers, fleet admins & driver assignments
          - text: ➔ CURRENT STEP
        - listitem:
          - text: "4"
          - heading "Roles & Permission" [level=4]
          - paragraph: Dispatchers
      - img
      - paragraph: Need Privisional help?
      - text: Contact
      - link "onboard@routeiq.com":
        - /url: mailto:onboard@routeiq.com
      - text: or Ping regional support desk.
    - heading "Add your team" [level=2]
    - paragraph: Assign operational roles to members who will manage dispatch, fleet tracking, and driver execution.
    - button "Import users from CSV"
    - button "Template"
    - text: "Active Team Members 11 configured All accounts ready for activation Default Hub: Bhiwandi Central"
    - region "Active team members":
      - table:
        - rowgroup:
          - row "Name Work email Role Branch":
            - columnheader "Name"
            - columnheader "Work email"
            - columnheader "Role"
            - columnheader "Branch"
        - rowgroup:
          - row "K Kumar +91 9864478989 kumar.kumar56@example.com Driver Bhiwandi central hub":
            - cell "K Kumar +91 9864478989":
              - text: K
              - textbox "Full name": Kumar
              - paragraph: +91 9864478989
            - cell "kumar.kumar56@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: kumar.kumar56@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "A Arul +91 9889543549 arulkk@gmail.com Driver Bhiwandi central hub":
            - cell "A Arul +91 9889543549":
              - text: A
              - textbox "Full name": Arul
              - paragraph: +91 9889543549
            - cell "arulkk@gmail.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: arulkk@gmail.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "A Arul +91 9876783549 arul12@gmail.com Driver Bhiwandi central hub":
            - cell "A Arul +91 9876783549":
              - text: A
              - textbox "Full name": Arul
              - paragraph: +91 9876783549
            - cell "arul12@gmail.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: arul12@gmail.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "K Kathir +91 9080897576 kathir.kumar56@example.com Driver Bhiwandi central hub":
            - cell "K Kathir +91 9080897576":
              - text: K
              - textbox "Full name": Kathir
              - paragraph: +91 9080897576
            - cell "kathir.kumar56@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: kathir.kumar56@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "V Vivek +91 9876349032 meenu67@gmail.com Driver Bhiwandi central hub":
            - cell "V Vivek +91 9876349032":
              - text: V
              - textbox "Full name": Vivek
              - paragraph: +91 9876349032
            - cell "meenu67@gmail.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: meenu67@gmail.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "RK Ravi Kumar +91 9080700620 ravi.kumag@example.com Driver Bhiwandi central hub":
            - cell "RK Ravi Kumar +91 9080700620":
              - text: RK
              - textbox "Full name": Ravi Kumar
              - paragraph: +91 9080700620
            - cell "ravi.kumag@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: ravi.kumag@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "RK Ravi Kumar +91 9080700610 ravi.kumag6@example.com Driver Bhiwandi central hub":
            - cell "RK Ravi Kumar +91 9080700610":
              - text: RK
              - textbox "Full name": Ravi Kumar
              - paragraph: +91 9080700610
            - cell "ravi.kumag6@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: ravi.kumag6@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "RK Ravi Kumar +91 9080700600 ravi.kuma6@example.com Driver Bhiwandi central hub":
            - cell "RK Ravi Kumar +91 9080700600":
              - text: RK
              - textbox "Full name": Ravi Kumar
              - paragraph: +91 9080700600
            - cell "ravi.kuma6@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: ravi.kuma6@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "RK Ravi Kumar +91 9080706100 ravi.kuma56@example.com Driver Bhiwandi central hub":
            - cell "RK Ravi Kumar +91 9080706100":
              - text: RK
              - textbox "Full name": Ravi Kumar
              - paragraph: +91 9080706100
            - cell "ravi.kuma56@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: ravi.kuma56@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "A Akil +91 9876536689 akil@gmail.com Driver Bhiwandi central hub":
            - cell "A Akil +91 9876536689":
              - text: A
              - textbox "Full name": Akil
              - paragraph: +91 9876536689
            - cell "akil@gmail.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: akil@gmail.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
      - navigation "Table pagination":
        - text: Showing 1–10 of 11 Rows per page
        - combobox "Rows per page":
          - option "10" [selected]
          - option "25"
          - option "50"
        - button "Go to previous page" [disabled]: Previous
        - button "Go to page 1": "1"
        - button "Go to page 2": "2"
        - button "Go to next page": Next
    - button "Add another team member or driver"
    - paragraph: Automated invite emails with setup links will be dispatched immediately upon completion.
    - checkbox [checked]
    - text: Send SMS invite to drivers
    - heading "Role permissions" [level=3]
    - paragraph: Access control matrices for logistics operations
    - heading "Org admin" [level=2]
    - text: LEVEL 1
    - paragraph: Full platform control, billing, branch setup, and enterprise audit access.
    - heading "Fleet manager" [level=2]
    - paragraph: Configures vehicle telemetry, maintenance logs, and asset allocation across depots.
    - heading "Dispatcher" [level=2]
    - text: LEVEL 2
    - paragraph: Creates and manages daily delivery runs, live route re-optimization, and exception resolution.
    - heading "Driver" [level=2]
    - text: SELECTED
    - paragraph: Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.
    - paragraph: "ePOD: YES • Route edit: NO"
    - text: Granular custom permissions can be refined later in Organization Settings.
    - button "Back"
    - text: Step 3 of 4
    - button "Continue to roles"
  - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
  - link "Privacy":
    - /url: "#privacy"
  - text: ·
  - link "Terms":
    - /url: "#terms"
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | const { LoginPage } = require('../Pages/LoginPage');
  3   | const { FleetPage } = require('../Pages/FleetPage');
  4   | 
  5   | const config = {
  6   |   baseUrl: 'https://dpi2n8geyjp6x.cloudfront.net/',
  7   |   org: 'MAH-LOGIX',
  8   |   email: 'testingteamkiaq@gmail.com',
  9   |   password: 'Testing@123456',
  10  | };
  11  | 
  12  | // new registration number every time
  13  | const newReg = () => 'TN-10-ZZ-' + String(Date.now()).slice(-4);
  14  | const vehicle = () => ({
  15  |   reg: newReg(), model: 'Tata ACE', payload: '1000', volume: '10', obd: 'OBD-IN-88914-B',
  16  | });
  17  | 
  18  | const negativeVehicle = [
  19  |   ['empty registration number', { reg: '' }],
  20  |   ['empty make and model', { model: '' }],
  21  |   ['empty OBD unit', { obd: '' }],
  22  |   ['zero payload and volume', { payload: '0', volume: '0' }],
  23  | ];
  24  | 
  25  | let login;
  26  | let fleet;
  27  | 
  28  | test.use({ actionTimeout: 30000 });
  29  | 
  30  | // 1 Logout
  31  | test.beforeEach(async ({ page }) => {
  32  |   test.setTimeout(180000);
  33  |   login = new LoginPage(page);
  34  |   fleet = new FleetPage(page);
  35  |   await login.openAndLogout();
  36  | });
  37  | 
  38  | // ---------------- Logout and Login ----------------
  39  | test.describe('Logout and Login', () => {
  40  |   test('Positive - logout shows the sign in page @positive', async () => {
  41  |     await expect(login.signIn).toBeEnabled();
  42  |     await expect(login.orgCode).toHaveValue('');
  43  |   });
  44  | 
  45  |   test('Negative - fleet page should not show the user after logout @negative', async ({ page }) => {
  46  |     await page.goto(new URL('/app/fleet', config.baseUrl).href);
  47  |     await page.waitForTimeout(3000);
  48  |     await expect(page.getByText('TestingTeam')).toHaveCount(0);
  49  |   });
  50  | 
  51  |   test('Negative - wrong password should not open hub page @negative', async () => {
  52  |     await login.login(config.org, config.email, 'Wrong@123');
  53  |     await expect(fleet.hubTitle).toHaveCount(0);
  54  |     await expect(login.password).toHaveValue('Wrong@123');
  55  |   });
  56  | });
  57  | 
  58  | test.describe('After login', () => {
  59  |   // 2 Login
  60  |   test.beforeEach(async () => {
  61  |     await login.login(config.org, config.email, config.password);
  62  |     await expect(fleet.hubTitle).toHaveText('Select operational hub', { timeout: 30000 });
  63  |     await fleet.waitForHubs();
  64  |   });
  65  | 
  66  |   // 3 Hub selection
  67  |   test('Positive - both hubs are listed and dashboard opens @positive', async ({ page }) => {
  68  |     await expect(fleet.bhiwandiHub).toHaveText('Bhiwandi central hub');
  69  |     await expect(fleet.pallavaramHub).toHaveCount(1);
  70  |     await expect(fleet.launchButton).toBeEnabled();
  71  |     await fleet.selectHub();
> 72  |     await expect(page).toHaveURL(/\/app/);
      |                        ^ Error: expect(page).toHaveURL(expected) failed
  73  |   });
  74  | 
  75  |   test.describe('Dashboard', () => {
  76  |     test.beforeEach(async () => {
  77  |       await fleet.selectHub();
  78  |     });
  79  | 
  80  |     // 4 Onboarding
  81  |     test('Positive - complete all onboarding steps @positive', async ({ page }) => {
  82  |       await fleet.onboardingMenu.click();
  83  |       await expect(page).toHaveURL(/onboarding$/);
  84  |       await expect(fleet.orgName).toHaveValue(/.+/);
  85  |       await fleet.continueButton.click();
  86  | 
  87  |       await expect(page).toHaveURL(/onboarding\/fleet/);
  88  |       await fleet.usersButton.click();
  89  | 
  90  |       await expect(page).toHaveURL(/territories/);
  91  |       await fleet.smsCheckbox.uncheck(); // no SMS to drivers
  92  |       await expect(fleet.smsCheckbox).not.toBeChecked();
  93  |       await fleet.rolesButton.click();
  94  | 
  95  |       await expect(page).toHaveURL(/rbac/);
  96  |       await fleet.confirmButton.click();
  97  | 
  98  |       await expect(fleet.completeTitle).toHaveText('Organization Onboarding Complete');
  99  |       // Possible defect: page shows "[object Object]" instead of operating hours
  100 |       await expect.soft(page.getByText('[object Object]')).toHaveCount(0);
  101 |       await fleet.dashboardButton.click();
  102 |       await expect(page).toHaveURL(/\/app/);
  103 |     });
  104 | 
  105 |     test('Negative - empty organization name should not continue @negative', async ({ page }) => {
  106 |       await fleet.onboardingMenu.click();
  107 |       await expect(fleet.orgName).toHaveValue(/.+/); // wait for saved data
  108 |       await fleet.orgName.fill('');
  109 |       await fleet.continueButton.click({ force: true });
  110 |       await page.waitForTimeout(3000);
  111 |       await expect(page).toHaveURL(/onboarding$/);
  112 |     });
  113 | 
  114 |     // 5 Fleet Management
  115 |     test.describe('Fleet Management', () => {
  116 |       test.beforeEach(async () => {
  117 |         await fleet.openFleet();
  118 |       });
  119 | 
  120 |       test('Positive - fleet page opens @positive', async ({ page }) => {
  121 |         await expect(page).toHaveURL(/app\/fleet/);
  122 |         await expect(fleet.addButton).toBeEnabled();
  123 |         await expect(page.getByRole('button', { name: /^All\s*\d+/ })).toHaveText(/\d+/);
  124 |       });
  125 | 
  126 |       test('Positive - filter shows the matching vehicle @positive', async ({ page }) => {
  127 |         await fleet.filterBox.fill('MH-04-JK-5514');
  128 |         await expect(page.getByText('MH-04-JK-5514', { exact: true })).toHaveCount(1);
  129 |       });
  130 | 
  131 |       test('Negative - filter with wrong number shows no vehicle @negative', async ({ page }) => {
  132 |         await fleet.filterBox.fill('XX-00-XX-0000');
  133 |         await expect(page.getByText('MH-04-JK-5514', { exact: true })).toHaveCount(0);
  134 |       });
  135 | 
  136 |       // 6 Add vehicle
  137 |       test('Positive - add a new vehicle @positive', async ({ page }) => {
  138 |         const data = vehicle();
  139 |         await fleet.fillVehicle(data);
  140 |         await expect(fleet.regNumber).toHaveValue(data.reg);
  141 |         await fleet.register();
  142 |         await expect(fleet.popupTitle).toHaveCount(0);
  143 |         await fleet.filterBox.fill(data.reg);
  144 |         await expect(page.getByText(data.reg, { exact: true })).toHaveCount(1);
  145 |       });
  146 | 
  147 |       test('Positive - cancel closes the popup @positive', async () => {
  148 |         await fleet.addButton.click();
  149 |         await fleet.cancelButton.click();
  150 |         await expect(fleet.popupTitle).toHaveCount(0);
  151 |       });
  152 | 
  153 |       // Possible defect: Home Terminal Node box is empty
  154 |       test('Negative - home terminal should not be empty @negative @defect', async () => {
  155 |         await fleet.addButton.click();
  156 |         await expect(fleet.homeTerminal).toHaveValue(/.+/);
  157 |       });
  158 | 
  159 |       for (const [name, change] of negativeVehicle) {
  160 |         test(`Negative - ${name} @negative`, async ({ page }) => {
  161 |           await fleet.fillVehicle({ ...vehicle(), ...change });
  162 |           await fleet.register();
  163 |           await page.waitForTimeout(3000);
  164 |           await expect(fleet.popupTitle).toHaveCount(1); // popup must stay open
  165 |         });
  166 |       }
  167 |     });
  168 |   });
  169 | });
  170 | 
  171 | 
```