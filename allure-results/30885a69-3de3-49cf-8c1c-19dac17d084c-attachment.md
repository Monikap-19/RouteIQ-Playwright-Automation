# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> Fleet Management full flow
- Location: tests\fleet.spec.js:35:1

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /\/app/
Received string:  "https://dpi2n8geyjp6x.cloudfront.net/auth/onboarding/territories"

Call log:
  - Expect "toHaveURL" with timeout 30000ms
    9 × locator resolved to <html lang="en" data-theme="dark">…</html>
      - unexpected value "https://dpi2n8geyjp6x.cloudfront.net/auth/selecthub"
    23 × locator resolved to <html lang="en" data-theme="dark">…</html>
       - unexpected value "https://dpi2n8geyjp6x.cloudfront.net/auth/onboarding/territories"
  - Target page, context or browser has been closed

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
  6   |   org: 'MAH-LOGIX',
  7   |   email: 'testingteamkiaq@gmail.com',
  8   |   password: 'Testing@123456',
  9   | };
  10  | 
  11  | const vehicle = () => ({
  12  |   reg: 'TN-10-ZZ-' + String(Date.now()).slice(-4),
  13  |   model: 'Tata ACE', payload: '1000', volume: '10', obd: 'OBD-IN-88914-B',
  14  | });
  15  | 
  16  | // these must NOT be saved
  17  | const negativeVehicle = [
  18  |   ['empty registration number', { reg: '' }],
  19  |   ['empty make and model', { model: '' }],
  20  |   ['empty OBD unit', { obd: '' }],
  21  |   ['zero payload and volume', { payload: '0', volume: '0' }],
  22  |   ['special characters in model', { model: '@&@' }],
  23  |   ['numbers only in model', { model: '11232221221' }],
  24  | ];
  25  | 
  26  | // no * mark on these fields, so the vehicle should save without them
  27  | const optionalFields = [
  28  |   ['empty payload capacity', { payload: '' }],
  29  |   ['empty volumetric capacity', { volume: '' }],
  30  | ];
  31  | 
  32  | test.use({ actionTimeout: 30000 });
  33  | 
  34  | // one browser, one logout, one login. expect.soft = note the failure and continue
  35  | test('Fleet Management full flow', async ({ page }) => {
  36  |   test.setTimeout(600000);
  37  |   const login = new LoginPage(page);
  38  |   const fleet = new FleetPage(page);
  39  |   const slow = { timeout: 30000 };
  40  | 
  41  |   await test.step('1 Logout', async () => {
  42  |     await login.openAndLogout();
  43  |     await expect(login.signIn).toBeEnabled();
  44  |   });
  45  | 
  46  |   await test.step('2 Login', async () => {
  47  |     await login.login(config.org, config.email, config.password);
  48  |     await expect(fleet.hubTitle).toHaveText('Select operational hub', slow);
  49  |   });
  50  | 
  51  |   await test.step('3 Select hub', async () => {
  52  |     await fleet.waitForHubs();
  53  |     await fleet.selectHub();
> 54  |     await expect(page).toHaveURL(/\/app/, slow);
      |                        ^ Error: expect(page).toHaveURL(expected) failed
  55  |   });
  56  | 
  57  |   await test.step('4 Onboarding - Organization: scroll and continue', async () => {
  58  |     await fleet.scrollAndClick(fleet.onboardingMenu);
  59  |     await expect(fleet.orgName).toHaveValue(/.+/, slow);
  60  |     await fleet.scrollAndClick(fleet.continueButton);
  61  |     await expect(page).toHaveURL(/onboarding\/fleet/, slow);
  62  |   });
  63  | 
  64  |   await test.step('5 Fleet and vehicles: scroll and continue', async () => {
  65  |     await fleet.scrollAndClick(fleet.usersButton);
  66  |     await expect(page).toHaveURL(/territories/, slow);
  67  |   });
  68  | 
  69  |   await test.step('6 Users and roles: scroll and continue', async () => {
  70  |     await fleet.scrollDown(fleet.rolesButton);
  71  |     await fleet.smsCheckbox.untickSms(); // no SMS to drivers
  72  |     await fleet.scrollAndClick(fleet.rolesButton);
  73  |     await expect(page).toHaveURL(/rbac/, slow);
  74  |   });
  75  | 
  76  |   await test.step('7 Roles and permission: scroll and confirm', async () => {
  77  |     await fleet.scrollAndClick(fleet.confirmButton);
  78  |     await expect(fleet.completeTitle).toHaveText('Organization Onboarding Complete', slow);
  79  |   });
  80  | 
  81  |   await test.step('8 Enter dashboard', async () => {
  82  |     await fleet.scrollAndClick(fleet.dashboardButton);
  83  |     await expect(page).toHaveURL(/\/app/, slow);
  84  |   });
  85  | 
  86  |   // ---------- positive and negative checks: Fleet Management only ----------
  87  |   await test.step('9 Positive - Fleet Management', async () => {
  88  |     await fleet.openFleet();
  89  |     await expect(page).toHaveURL(/app\/fleet/);
  90  |     await expect(fleet.addButton).toBeEnabled();
  91  |   });
  92  | 
  93  |   const rows = page.getByRole('checkbox'); // one checkbox for each vehicle row
  94  | 
  95  |   await test.step('10 Status tabs', async () => {
  96  |     for (const name of ['All', 'Available', 'Assigned', 'On route', 'Delayed', 'Maintenance', 'Offline']) {
  97  |       const tab = page.getByRole('button', { name: new RegExp('^' + name + '\\s*\\d+') });
  98  |       const count = Number((await tab.innerText()).match(/\d+/)[0]);
  99  |       await tab.click();
  100 |       if (count === 0) await expect.soft(rows, name + ' should be empty').toHaveCount(0);
  101 |       else await expect.soft(rows, name + ' should show vehicles').not.toHaveCount(0);
  102 |     }
  103 |     await page.getByRole('button', { name: /^All\s*\d+/ }).click();
  104 |   });
  105 | 
  106 |   await test.step('11 Zone and Powertrain dropdowns', async () => {
  107 |     for (const word of ['Hub Zones', 'Powertrains']) {
  108 |       const dropdown = page.locator('select').filter({ hasText: word });
  109 |       const count = await dropdown.locator('option').count();
  110 |       for (let i = 0; i < count; i++) {
  111 |         const value = await dropdown.locator('option').nth(i).evaluate((o) => o.value);
  112 |         await dropdown.selectOption({ index: i });
  113 |         await expect.soft(dropdown).toHaveValue(value);
  114 |         await page.waitForTimeout(1000);
  115 |       }
  116 |       await dropdown.selectOption({ index: 0 });
  117 |     }
  118 | 
  119 |     // negative: when CNG is selected, no Diesel vehicle should be shown
  120 |     const powertrain = page.locator('select').filter({ hasText: 'Powertrains' });
  121 |     const names = await powertrain.locator('option').allTextContents();
  122 |     const cng = names.findIndex((text) => text.includes('CNG'));
  123 |     if (cng >= 0) {
  124 |       await powertrain.selectOption({ index: cng });
  125 |       const diesel = page.locator("xpath=//*[not(self::option)][normalize-space(text())='Diesel']");
  126 |       await expect.soft(diesel, 'powertrain filter shows Diesel for CNG').toHaveCount(0);
  127 |       await powertrain.selectOption({ index: 0 });
  128 |     }
  129 |   });
  130 | 
  131 |   await test.step('12 Filter - positive and negative', async () => {
  132 |     const reg = (await page.getByText(/^[A-Z]{2}-\d{2}-[A-Z]{2}-\d{4}$/).first().innerText()).trim();
  133 |     const found = page.getByText(reg, { exact: true });
  134 | 
  135 |     await fleet.filterBox.fill(reg);
  136 |     await expect.soft(found, 'filter by registration').toHaveCount(1);
  137 |     await fleet.filterBox.fill(reg.toLowerCase());
  138 |     await expect.soft(found, 'filter with small letters').toHaveCount(1);
  139 |     await fleet.filterBox.fill('XX-00-XX-0000');
  140 |     await expect.soft(rows, 'wrong number should show nothing').toHaveCount(0);
  141 |     await fleet.filterBox.fill('');
  142 |   });
  143 | 
  144 |   // fill the popup, register, then close it if it is still open
  145 |   const tryVehicle = async (title, change, shouldSave) => {
  146 |     await test.step(title, async () => {
  147 |       await fleet.fillVehicle({ ...vehicle(), ...change });
  148 |       await fleet.register();
  149 |       await page.waitForTimeout(3000);
  150 |       await expect.soft(fleet.popupTitle, title).toHaveCount(shouldSave ? 0 : 1);
  151 |       if (await fleet.popupTitle.isVisible()) await fleet.cancelButton.click();
  152 |     });
  153 |   };
  154 | 
```