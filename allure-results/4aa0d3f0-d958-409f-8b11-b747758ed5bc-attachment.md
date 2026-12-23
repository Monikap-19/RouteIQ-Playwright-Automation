# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> After login >> Dashboard >> Fleet Management >> Negative - filter with wrong number shows no vehicle @negative
- Location: tests\fleet.spec.js:133:7

# Error details

```
TimeoutError: locator.click: Timeout 30000ms exceeded.
Call log:
  - waiting for getByText('Fleet Management', { exact: true }).first()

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
                  - paragraph [ref=e49]: 88 vehicles configured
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
                  - checkbox [checked] [ref=e347] [cursor=pointer]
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
  1   | const { expect } = require('@playwright/test');
  2   | 
  3   | class FleetPage {
  4   |   constructor(page) {
  5   |     this.page = page;
  6   | 
  7   |     // hub page
  8   |     this.hubTitle = page.getByText('Select operational hub');
  9   |     this.bhiwandiHub = page.getByText('Bhiwandi central hub').first();
  10  |     this.pallavaramHub = page.getByText('Pallavaram', { exact: true });
  11  |     this.launchButton = page.getByRole('button', { name: /Launch Operations Dashboard/ });
  12  | 
  13  |     this.retryHubs = page.getByRole('button', { name: 'Retry loading hubs' });
  14  | 
  15  |     // onboarding
  16  |     this.onboardingMenu = page.getByText(/^Onbo(a)?rding$/);
  17  |     this.orgName = this.box('Organization name');
  18  |     this.continueButton = page.getByRole('button', { name: /^Continue/ });
  19  |     this.usersButton = page.getByRole('button', { name: /Continue to Users/ });
  20  |     this.smsCheckbox = page.getByRole('checkbox').last();
  21  |     this.rolesButton = page.getByRole('button', { name: /Continue to roles/ });
  22  |     this.confirmButton = page.getByRole('button', { name: /Confirm Roles/ });
  23  |     this.completeTitle = page.getByText('Organization Onboarding Complete');
  24  |     this.dashboardButton = page.getByRole('button', { name: /Enter Operations Dashboard/ });
  25  | 
  26  |     // fleet page
  27  |     this.fleetMenu = page.getByText('Fleet Management', { exact: true }).first();
  28  |     this.addButton = page.getByRole('button', { name: /Add vehicle/ });
  29  |     this.filterBox = page.getByPlaceholder(/Filter vehicle/);
  30  | 
  31  |     // add vehicle popup
  32  |     this.popupTitle = page.getByText('Add new fleet vehicle');
  33  |     this.regNumber = this.box(/registration number/i);
  34  |     this.model = this.box(/make & model/i);
  35  |     this.diesel = page.getByRole('button', { name: 'Diesel' });
  36  |     this.payload = this.box(/payload capacity/i);
  37  |     this.volume = this.box(/volumetric capacity/i);
  38  |     this.bodyType = this.box(/body type/i, 'select');
  39  |     this.obdUnit = this.box(/OBD-II telematics unit/i);
  40  |     this.homeTerminal = this.box(/home terminal node/i, 'select');
  41  |     this.registerButton = page.getByRole('button', { name: /Register/ });
  42  |     this.cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
  43  |   }
  44  | 
  45  |   // the box that comes after a label
  46  |   box(label, tag = 'input') {
  47  |     return this.page.getByText(label).first().locator(`xpath=following::${tag}[1]`);
  48  |   }
  49  | 
  50  |   // wait patiently until the hubs are loaded
  51  |   async waitForHubs() {
  52  |     for (let i = 0; i < 3; i++) {
  53  |       try {
  54  |         await this.bhiwandiHub.waitFor({ timeout: 30000 });
  55  |         return;
  56  |       } catch (error) {
  57  |         if (await this.retryHubs.isVisible()) await this.retryHubs.click();
  58  |       }
  59  |     }
  60  |     await expect(this.bhiwandiHub).toHaveText('Bhiwandi central hub');
  61  |   }
  62  | 
  63  |   // wait for the page to load, then scroll down slowly until the button is seen
  64  |   async scrollDown(button) {
  65  |     await button.waitFor({ timeout: 30000 });
  66  |     await this.page.waitForTimeout(3000); // let long lists load
  67  |     await this.page.mouse.move(20, 300); // left side, so the map does not zoom
  68  |     const height = this.page.viewportSize()?.height ?? 720;
  69  | 
  70  |     for (let i = 0; i < 60; i++) {
  71  |       const box = await button.boundingBox();
  72  |       if (box && box.y >= 0 && box.y + box.height <= height) break;
  73  |       await this.page.mouse.wheel(0, 400);
  74  |       await this.page.waitForTimeout(300);
  75  |     }
  76  |     await button.scrollIntoViewIfNeeded();
  77  |   }
  78  | 
  79  |   async scrollAndClick(button) {
  80  |     await this.scrollDown(button);
  81  |     await button.click();
  82  |   }
  83  | 
  84  |   async selectHub() {
  85  |     await this.bhiwandiHub.click(); // selects the radio button
  86  |     await this.scrollAndClick(this.launchButton);
  87  |   }
  88  | 
  89  |   async openFleet() {
> 90  |     await this.fleetMenu.click();
      |                          ^ TimeoutError: locator.click: Timeout 30000ms exceeded.
  91  |     await this.addButton.waitFor();
  92  |   }
  93  | 
  94  |   async fillVehicle(data) {
  95  |     await this.addButton.click();
  96  |     await this.regNumber.fill(data.reg);
  97  |     await this.model.fill(data.model);
  98  |     await this.diesel.click();
  99  |     await this.payload.fill(data.payload);
  100 |     await this.volume.fill(data.volume);
  101 |     await this.bodyType.selectOption({ label: 'Dry Van' });
  102 |     await this.obdUnit.fill(data.obd);
  103 |   }
  104 | 
  105 |   async register() {
  106 |     // force: a disabled button should not stop the test
  107 |     await this.registerButton.click({ force: true });
  108 |   }
  109 | }
  110 | 
  111 | module.exports = { FleetPage };
```