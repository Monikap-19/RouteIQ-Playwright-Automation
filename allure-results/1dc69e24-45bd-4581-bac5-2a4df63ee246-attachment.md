# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> After login >> Dashboard >> Positive - complete all onboarding steps @positive
- Location: tests\fleet.spec.js:81:5

# Error details

```
Error: locator.uncheck: Clicking the checkbox did not change its state
Call log:
  - waiting for getByRole('checkbox').last()
    - locator resolved to <input checked id="_r_f_" type="checkbox" class="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary cursor-pointer transition-all shrink-0"/>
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
                  - paragraph [ref=e49]: 86 vehicles configured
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
  72  |     await expect(page).toHaveURL(/\/app/);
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
> 91  |       await fleet.smsCheckbox.uncheck(); // no SMS to drivers
      |                               ^ Error: locator.uncheck: Clicking the checkbox did not change its state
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