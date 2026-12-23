# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> Fleet Management full flow
- Location: tests\fleet.spec.js:35:1

# Error details

```
Error: locator.uncheck: Clicking the checkbox did not change its state
Call log:
  - waiting for getByRole('checkbox').last()
    - locator resolved to <input checked id="_r_4_" type="checkbox" class="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer transition-all shrink-0"/>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action
    - click action done
    - waiting for scheduled navigations to finish
    - navigations have finished

```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - generic [ref=e6]:
        - link [ref=e7] [cursor=pointer]:
          - /url: /auth/login
        - navigation [ref=e19]:
          - link "Profile" [ref=e20] [cursor=pointer]:
            - /url: /auth/onboarding
          - link "Fleet" [ref=e21] [cursor=pointer]:
            - /url: /auth/onboarding/fleet
          - link "Territories" [ref=e22] [cursor=pointer]:
            - /url: ""
          - link "Integrations" [ref=e23] [cursor=pointer]:
            - /url: /auth/onboarding/integrations
      - link "Save and exit" [ref=e25] [cursor=pointer]:
        - /url: /auth
  - generic [ref=e29]:
    - region "Notifications Alt+T"
    - main [ref=e30]:
      - generic [ref=e31]:
        - complementary [ref=e32]:
          - generic [ref=e33]:
            - generic [ref=e34]:
              - generic [ref=e35]: Setup progress
              - generic [ref=e36]: 3 / 4
            - list [ref=e39]:
              - listitem [ref=e40] [cursor=pointer]:
                - generic [ref=e41]: ✓
                - generic [ref=e42]:
                  - heading "Organization & branches" [level=4] [ref=e43]
                  - paragraph [ref=e44]: Shree Freight Logistics Pvt Ltd
              - listitem [ref=e45] [cursor=pointer]:
                - generic [ref=e46]: ✓
                - generic [ref=e47]:
                  - heading "Fleet & vehicles" [level=4] [ref=e48]
                  - paragraph [ref=e49]: 89 vehicles configured
              - listitem [ref=e50] [cursor=pointer]:
                - generic [ref=e51]: "3"
                - generic [ref=e52]:
                  - heading "Users & roles" [level=4] [ref=e53]
                  - paragraph [ref=e54]: Dispatchers, fleet admins & driver assignments
                  - generic [ref=e55]: ➔ CURRENT STEP
              - listitem [ref=e56] [cursor=pointer]:
                - generic [ref=e57]: "4"
                - generic [ref=e58]:
                  - heading "Roles & Permission" [level=4] [ref=e59]
                  - paragraph [ref=e60]: Dispatchers
          - generic [ref=e61]:
            - paragraph [ref=e69]: Need Privisional help?
            - generic [ref=e70]:
              - text: Contact
              - link "onboard@routeiq.com" [ref=e71] [cursor=pointer]:
                - /url: mailto:onboard@routeiq.com
              - text: or Ping regional support desk.
        - generic [ref=e73]:
          - generic [ref=e74]:
            - generic [ref=e75]:
              - heading "Add your team" [level=2] [ref=e77]
              - paragraph [ref=e78]:
                - text: Assign operational roles to members who will manage dispatch,
                - generic [ref=e79]: fleet tracking, and driver execution.
            - generic [ref=e80]:
              - button "Import users from CSV" [ref=e81] [cursor=pointer]
              - button "Template" [ref=e87] [cursor=pointer]
          - generic [ref=e92]:
            - generic [ref=e93]:
              - generic [ref=e94]: Active Team Members
              - generic [ref=e95]: 11 configured
            - generic [ref=e96]:
              - generic [ref=e97]: All accounts ready for activation
              - generic [ref=e99]: "Default Hub: Bhiwandi Central"
          - generic [ref=e100]:
            - generic [ref=e101]:
              - region "Active team members" [ref=e102]:
                - table [ref=e104]:
                  - rowgroup [ref=e105]:
                    - row [ref=e106]:
                      - columnheader "Name" [ref=e107]
                      - columnheader "Work email" [ref=e108]
                      - columnheader "Role" [ref=e109]
                      - columnheader "Branch" [ref=e110]
                  - rowgroup [ref=e111]:
                    - row [ref=e112]:
                      - cell "K Kumar +91 9864478989" [ref=e113]:
                        - generic [ref=e115] [cursor=pointer]:
                          - generic [ref=e116]: K
                          - generic [ref=e117]:
                            - textbox "Full name" [ref=e120]: Kumar
                            - paragraph [ref=e121]: +91 9864478989
                      - cell [ref=e122]:
                        - textbox "Work email" [ref=e126]:
                          - /placeholder: Enter work email
                          - text: kumar.kumar56@example.com
                      - cell "Driver" [ref=e127]
                      - cell "Bhiwandi central hub" [ref=e130]
                    - row [ref=e133]:
                      - cell "A Arul +91 9889543549" [ref=e134]:
                        - generic [ref=e136] [cursor=pointer]:
                          - generic [ref=e137]: A
                          - generic [ref=e138]:
                            - textbox "Full name" [ref=e141]: Arul
                            - paragraph [ref=e142]: +91 9889543549
                      - cell [ref=e143]:
                        - textbox "Work email" [ref=e147]:
                          - /placeholder: Enter work email
                          - text: arulkk@gmail.com
                      - cell "Driver" [ref=e148]
                      - cell "Bhiwandi central hub" [ref=e151]
                    - row [ref=e154]:
                      - cell "A Arul +91 9876783549" [ref=e155]:
                        - generic [ref=e157] [cursor=pointer]:
                          - generic [ref=e158]: A
                          - generic [ref=e159]:
                            - textbox "Full name" [ref=e162]: Arul
                            - paragraph [ref=e163]: +91 9876783549
                      - cell [ref=e164]:
                        - textbox "Work email" [ref=e168]:
                          - /placeholder: Enter work email
                          - text: arul12@gmail.com
                      - cell "Driver" [ref=e169]
                      - cell "Bhiwandi central hub" [ref=e172]
                    - row [ref=e175]:
                      - cell "K Kathir +91 9080897576" [ref=e176]:
                        - generic [ref=e178] [cursor=pointer]:
                          - generic [ref=e179]: K
                          - generic [ref=e180]:
                            - textbox "Full name" [ref=e183]: Kathir
                            - paragraph [ref=e184]: +91 9080897576
                      - cell [ref=e185]:
                        - textbox "Work email" [ref=e189]:
                          - /placeholder: Enter work email
                          - text: kathir.kumar56@example.com
                      - cell "Driver" [ref=e190]
                      - cell "Bhiwandi central hub" [ref=e193]
                    - row [ref=e196]:
                      - cell "V Vivek +91 9876349032" [ref=e197]:
                        - generic [ref=e199] [cursor=pointer]:
                          - generic [ref=e200]: V
                          - generic [ref=e201]:
                            - textbox "Full name" [ref=e204]: Vivek
                            - paragraph [ref=e205]: +91 9876349032
                      - cell [ref=e206]:
                        - textbox "Work email" [ref=e210]:
                          - /placeholder: Enter work email
                          - text: meenu67@gmail.com
                      - cell "Driver" [ref=e211]
                      - cell "Bhiwandi central hub" [ref=e214]
                    - row [ref=e217]:
                      - cell "RK Ravi Kumar +91 9080700620" [ref=e218]:
                        - generic [ref=e220] [cursor=pointer]:
                          - generic [ref=e221]: RK
                          - generic [ref=e222]:
                            - textbox "Full name" [ref=e225]: Ravi Kumar
                            - paragraph [ref=e226]: +91 9080700620
                      - cell [ref=e227]:
                        - textbox "Work email" [ref=e231]:
                          - /placeholder: Enter work email
                          - text: ravi.kumag@example.com
                      - cell "Driver" [ref=e232]
                      - cell "Bhiwandi central hub" [ref=e235]
                    - row [ref=e238]:
                      - cell "RK Ravi Kumar +91 9080700610" [ref=e239]:
                        - generic [ref=e241] [cursor=pointer]:
                          - generic [ref=e242]: RK
                          - generic [ref=e243]:
                            - textbox "Full name" [ref=e246]: Ravi Kumar
                            - paragraph [ref=e247]: +91 9080700610
                      - cell [ref=e248]:
                        - textbox "Work email" [ref=e252]:
                          - /placeholder: Enter work email
                          - text: ravi.kumag6@example.com
                      - cell "Driver" [ref=e253]
                      - cell "Bhiwandi central hub" [ref=e256]
                    - row [ref=e259]:
                      - cell "RK Ravi Kumar +91 9080700600" [ref=e260]:
                        - generic [ref=e262] [cursor=pointer]:
                          - generic [ref=e263]: RK
                          - generic [ref=e264]:
                            - textbox "Full name" [ref=e267]: Ravi Kumar
                            - paragraph [ref=e268]: +91 9080700600
                      - cell [ref=e269]:
                        - textbox "Work email" [ref=e273]:
                          - /placeholder: Enter work email
                          - text: ravi.kuma6@example.com
                      - cell "Driver" [ref=e274]
                      - cell "Bhiwandi central hub" [ref=e277]
                    - row [ref=e280]:
                      - cell "RK Ravi Kumar +91 9080706100" [ref=e281]:
                        - generic [ref=e283] [cursor=pointer]:
                          - generic [ref=e284]: RK
                          - generic [ref=e285]:
                            - textbox "Full name" [ref=e288]: Ravi Kumar
                            - paragraph [ref=e289]: +91 9080706100
                      - cell [ref=e290]:
                        - textbox "Work email" [ref=e294]:
                          - /placeholder: Enter work email
                          - text: ravi.kuma56@example.com
                      - cell "Driver" [ref=e295]
                      - cell "Bhiwandi central hub" [ref=e298]
                    - row [ref=e301]:
                      - cell "A Akil +91 9876536689" [ref=e302]:
                        - generic [ref=e304] [cursor=pointer]:
                          - generic [ref=e305]: A
                          - generic [ref=e306]:
                            - textbox "Full name" [ref=e309]: Akil
                            - paragraph [ref=e310]: +91 9876536689
                      - cell [ref=e311]:
                        - textbox "Work email" [ref=e315]:
                          - /placeholder: Enter work email
                          - text: akil@gmail.com
                      - cell "Driver" [ref=e316]
                      - cell "Bhiwandi central hub" [ref=e319]
                - navigation "Table pagination" [ref=e322]:
                  - generic [ref=e323]:
                    - generic [ref=e324]:
                      - text: Showing
                      - generic [ref=e325]: 1–10
                      - text: of 11
                    - generic [ref=e326]:
                      - text: Rows per page
                      - combobox "Rows per page" [ref=e327]:
                        - option "10" [selected]
                        - option "25"
                        - option "50"
                  - generic "Pagination pages" [ref=e328]:
                    - button "Go to previous page" [disabled] [ref=e329]: Previous
                    - button "Go to page 1" [ref=e330]: "1"
                    - button "Go to page 2" [ref=e331]: "2"
                    - button "Go to next page" [ref=e332]: Next
              - button "Add another team member or driver" [ref=e333] [cursor=pointer]
              - generic [ref=e338]:
                - paragraph [ref=e343]: Automated invite emails with setup links will be dispatched immediately upon completion.
                - generic [ref=e346]:
                  - checkbox [checked] [active] [ref=e347] [cursor=pointer]
                  - generic [ref=e348]: Send SMS invite to drivers
            - generic [ref=e349]:
              - heading "Role permissions" [level=3] [ref=e351]
              - paragraph [ref=e352]: Access control matrices for logistics operations
              - generic [ref=e353]:
                - generic [ref=e354]:
                  - generic [ref=e355]:
                    - heading "Org admin" [level=2] [ref=e356]
                    - generic [ref=e360]: LEVEL 1
                  - paragraph [ref=e362]: Full platform control, billing, branch setup, and enterprise audit access.
                - generic [ref=e363]:
                  - heading "Fleet manager" [level=2] [ref=e365]
                  - paragraph [ref=e372]: Configures vehicle telemetry, maintenance logs, and asset allocation across depots.
                - generic [ref=e373]:
                  - generic [ref=e374]:
                    - heading "Dispatcher" [level=2] [ref=e375]
                    - generic [ref=e380]: LEVEL 2
                  - paragraph [ref=e382]: Creates and manages daily delivery runs, live route re-optimization, and exception resolution.
                - generic [ref=e383]:
                  - generic [ref=e384]:
                    - heading "Driver" [level=2] [ref=e385]
                    - generic [ref=e388]: SELECTED
                  - generic [ref=e389]:
                    - paragraph [ref=e390]: Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.
                    - paragraph [ref=e391]: "ePOD: YES • Route edit: NO"
              - generic [ref=e392]: Granular custom permissions can be refined later in Organization Settings.
          - generic [ref=e395]:
            - button "Back" [ref=e396] [cursor=pointer]
            - generic [ref=e400]:
              - generic [ref=e401]: Step 3 of 4
              - button "Continue to roles" [ref=e402] [cursor=pointer]
  - generic [ref=e406]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e407] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e408] [cursor=pointer]:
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
  51  |  await test.step('3 Select hub', async () => {
  52  |     await fleet.waitForHubs();
  53  |     await fleet.selectHub();
  54  |     // dashboard, or a saved onboarding page
  55  |     await expect(page).toHaveURL(/\/(app|auth\/onboarding)/, slow);
  56  |   });
  57  | 
  58  |   const at = (part) => page.url().includes('/onboarding/' + part);
  59  | 
  60  |   // on the dashboard: open onboarding from the menu
  61  |   if (!page.url().includes('/onboarding')) {
  62  |     await fleet.scrollAndClick(fleet.onboardingMenu);
  63  |     await expect(page).toHaveURL(/onboarding/, slow);
  64  |   }
  65  | 
  66  |   // each step runs only if its page is still pending
  67  |   if (!at('fleet') && !at('territories') && !at('rbac')) {
  68  |     await test.step('4 Organization', async () => {
  69  |       await expect(fleet.orgName).toHaveValue(/.+/, slow);
  70  |       await fleet.scrollAndClick(fleet.continueButton);
  71  |       await expect(page).toHaveURL(/onboarding\/fleet/, slow);
  72  |     });
  73  |   }
  74  | 
  75  |   if (at('fleet')) {
  76  |     await test.step('5 Fleet and vehicles', async () => {
  77  |       await fleet.scrollAndClick(fleet.usersButton);
  78  |       await expect(page).toHaveURL(/territories/, slow);
  79  |     });
  80  |   }
  81  | 
  82  |   if (at('territories')) {
  83  |     await test.step('6 Users and roles', async () => {
  84  |       await fleet.scrollDown(fleet.rolesButton);
> 85  |       await fleet.smsCheckbox.uncheck(); // no SMS to drivers
      |                               ^ Error: locator.uncheck: Clicking the checkbox did not change its state
  86  |       await fleet.scrollAndClick(fleet.rolesButton);
  87  |       await expect(page).toHaveURL(/rbac/, slow);
  88  |     });
  89  |   }
  90  | 
  91  |   await test.step('7 Roles and permission', async () => {
  92  |     await fleet.scrollAndClick(fleet.confirmButton);
  93  |     await expect(fleet.completeTitle).toHaveText('Organization Onboarding Complete', slow);
  94  |   });
  95  | 
  96  |   await test.step('8 Enter dashboard', async () => {
  97  |     await fleet.scrollAndClick(fleet.dashboardButton);
  98  |     await expect(page).toHaveURL(/\/app/, slow);
  99  |   });
  100 |   // ---------- positive and negative checks: Fleet Management only ----------
  101 |   await test.step('9 Positive - Fleet Management', async () => {
  102 |     await fleet.openFleet();
  103 |     await expect(page).toHaveURL(/app\/fleet/);
  104 |     await expect(fleet.addButton).toBeEnabled();
  105 |   });
  106 | 
  107 |   const rows = page.getByRole('checkbox'); // one checkbox for each vehicle row
  108 | 
  109 |   await test.step('10 Status tabs', async () => {
  110 |     for (const name of ['All', 'Available', 'Assigned', 'On route', 'Delayed', 'Maintenance', 'Offline']) {
  111 |       const tab = page.getByRole('button', { name: new RegExp('^' + name + '\\s*\\d+') });
  112 |       const count = Number((await tab.innerText()).match(/\d+/)[0]);
  113 |       await tab.click();
  114 |       if (count === 0) await expect.soft(rows, name + ' should be empty').toHaveCount(0);
  115 |       else await expect.soft(rows, name + ' should show vehicles').not.toHaveCount(0);
  116 |     }
  117 |     await page.getByRole('button', { name: /^All\s*\d+/ }).click();
  118 |   });
  119 | 
  120 |   await test.step('11 Zone and Powertrain dropdowns', async () => {
  121 |     for (const word of ['Hub Zones', 'Powertrains']) {
  122 |       const dropdown = page.locator('select').filter({ hasText: word });
  123 |       const count = await dropdown.locator('option').count();
  124 |       for (let i = 0; i < count; i++) {
  125 |         const value = await dropdown.locator('option').nth(i).evaluate((o) => o.value);
  126 |         await dropdown.selectOption({ index: i });
  127 |         await expect.soft(dropdown).toHaveValue(value);
  128 |         await page.waitForTimeout(1000);
  129 |       }
  130 |       await dropdown.selectOption({ index: 0 });
  131 |     }
  132 | 
  133 |     // negative: when CNG is selected, no Diesel vehicle should be shown
  134 |     const powertrain = page.locator('select').filter({ hasText: 'Powertrains' });
  135 |     const names = await powertrain.locator('option').allTextContents();
  136 |     const cng = names.findIndex((text) => text.includes('CNG'));
  137 |     if (cng >= 0) {
  138 |       await powertrain.selectOption({ index: cng });
  139 |       const diesel = page.locator("xpath=//*[not(self::option)][normalize-space(text())='Diesel']");
  140 |       await expect.soft(diesel, 'powertrain filter shows Diesel for CNG').toHaveCount(0);
  141 |       await powertrain.selectOption({ index: 0 });
  142 |     }
  143 |   });
  144 | 
  145 |   await test.step('12 Filter - positive and negative', async () => {
  146 |     const reg = (await page.getByText(/^[A-Z]{2}-\d{2}-[A-Z]{2}-\d{4}$/).first().innerText()).trim();
  147 |     const found = page.getByText(reg, { exact: true });
  148 | 
  149 |     await fleet.filterBox.fill(reg);
  150 |     await expect.soft(found, 'filter by registration').toHaveCount(1);
  151 |     await fleet.filterBox.fill(reg.toLowerCase());
  152 |     await expect.soft(found, 'filter with small letters').toHaveCount(1);
  153 |     await fleet.filterBox.fill('XX-00-XX-0000');
  154 |     await expect.soft(rows, 'wrong number should show nothing').toHaveCount(0);
  155 |     await fleet.filterBox.fill('');
  156 |   });
  157 | 
  158 |   // fill the popup, register, then close it if it is still open
  159 |   const tryVehicle = async (title, change, shouldSave) => {
  160 |     await test.step(title, async () => {
  161 |       await fleet.fillVehicle({ ...vehicle(), ...change });
  162 |       await fleet.register();
  163 |       await page.waitForTimeout(3000);
  164 |       await expect.soft(fleet.popupTitle, title).toHaveCount(shouldSave ? 0 : 1);
  165 |       if (await fleet.popupTitle.isVisible()) await fleet.cancelButton.click();
  166 |     });
  167 |   };
  168 | 
  169 |   for (const [name, change] of negativeVehicle) {
  170 |     await tryVehicle('13 Negative add vehicle - ' + name, change, false);
  171 |   }
  172 |   for (const [name, change] of optionalFields) {
  173 |     await tryVehicle('14 Optional field - ' + name, change, true);
  174 |   }
  175 | 
  176 |   const data = vehicle();
  177 |   await test.step('15 Positive - add vehicle', async () => {
  178 |     await fleet.fillVehicle(data);
  179 |     await expect.soft(fleet.homeTerminal, 'home terminal node is not working').toHaveValue(/.+/);
  180 |     const corridor = page.locator('select').filter({ hasText: 'Add corridor' });
  181 |     if ((await corridor.locator('option').count()) > 1) await corridor.selectOption({ index: 1 });
  182 |     await fleet.register();
  183 |     await expect.soft(fleet.popupTitle, 'vehicle not saved').toHaveCount(0);
  184 |     if (await fleet.popupTitle.isVisible()) await fleet.cancelButton.click();
  185 |     await fleet.filterBox.fill(data.reg);
```