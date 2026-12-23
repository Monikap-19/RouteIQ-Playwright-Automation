# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> After login >> Positive - both hubs are listed and dashboard opens @positive
- Location: tests\fleet.spec.js:59:3

# Error details

```
ReferenceError: config is not defined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - region "Notifications Alt+T":
    - alert [ref=e5]:
      - text: Logout Successfull
      - button "close" [ref=e9] [cursor=pointer]
      - progressbar "notification timer" [ref=e14]
  - banner [ref=e15]:
    - generic [ref=e16]:
      - heading "RouteIQ" [level=2] [ref=e25]
      - paragraph [ref=e31] [cursor=pointer]: Select hub
    - textbox "Search Vehicles, drivers, orders..." [ref=e41]
    - generic [ref=e42]:
      - generic [ref=e43]:
        - generic [ref=e44] [cursor=pointer]: Live GPS
        - button [ref=e51] [cursor=pointer]
      - generic [ref=e57] [cursor=pointer]:
        - generic [ref=e58]: G
        - generic [ref=e59]:
          - paragraph [ref=e60]: Guest
          - paragraph [ref=e61]: Guest
  - generic [ref=e66]:
    - complementary [ref=e67]:
      - generic [ref=e68]:
        - navigation [ref=e69]:
          - generic [ref=e70]:
            - paragraph [ref=e71]: Operations
            - link "Operations Dashboard" [ref=e72] [cursor=pointer]:
              - /url: ""
            - link "Order & Staging" [ref=e80] [cursor=pointer]:
              - /url: /app/orders
            - link "Route Optimization" [ref=e87] [cursor=pointer]:
              - /url: /app/optimization
            - link "Dispatch Board" [ref=e92] [cursor=pointer]:
              - /url: /app/dispatch
            - link "Live Fleet Tracking" [ref=e96] [cursor=pointer]:
              - /url: /app/tracking
          - generic [ref=e105]:
            - paragraph [ref=e106]: Decision support
            - link "Exceptions & Recovery" [ref=e107] [cursor=pointer]:
              - /url: /app/exceptions
            - link "SLA Monitoring" [ref=e112] [cursor=pointer]:
              - /url: /app/sla
            - link "Demand Forecast" [ref=e117] [cursor=pointer]:
              - /url: /app/forecast
          - generic [ref=e123]:
            - paragraph [ref=e124]: Assets
            - link "Fleet Management" [ref=e125] [cursor=pointer]:
              - /url: /app/fleet
            - link "Customer & Geofences" [ref=e133] [cursor=pointer]:
              - /url: /app/customers
            - link "Driver Management" [ref=e141] [cursor=pointer]:
              - /url: /app/drivermgmt
          - generic [ref=e146]:
            - paragraph [ref=e147]: Governance
            - link "Analytics & Pilot Report" [ref=e148] [cursor=pointer]:
              - /url: /app/analytics
            - link "Audit & Compliance Log" [ref=e153] [cursor=pointer]:
              - /url: /app/audit
            - link "Integrations & Webhooks" [ref=e159] [cursor=pointer]:
              - /url: /app/integrations
            - link "Alert rules & Routing" [ref=e165] [cursor=pointer]:
              - /url: /app/alerts
            - link "Billing & Enterprise Plan" [ref=e169] [cursor=pointer]:
              - /url: /app/billing
        - link "Onbording" [ref=e174] [cursor=pointer]:
          - /url: /auth/onboarding
      - button [ref=e182] [cursor=pointer]
    - main [ref=e187]:
      - generic [ref=e188]:
        - generic [ref=e189]:
          - generic [ref=e190]:
            - generic [ref=e191]: Vehicle Fleet Telematics
            - generic [ref=e192]: 12s GPS delay
          - generic [ref=e194]:
            - heading "Operations dashboard" [level=1] [ref=e195]
            - generic [ref=e196]:
              - generic [ref=e197]:
                - paragraph [ref=e198]: Active
                - paragraph [ref=e199]:
                  - text: "5"
                  - generic [ref=e200]: / 5
              - generic [ref=e201]:
                - paragraph [ref=e202]: On-time
                - paragraph [ref=e203]: 94.6%
              - generic [ref=e204]:
                - paragraph [ref=e205]: Pending
                - paragraph [ref=e206]: "2"
              - generic [ref=e207]:
                - paragraph [ref=e208]: Exceptions
                - paragraph [ref=e209]:
                  - text: "3"
                  - generic [ref=e210]: (2 at risk · 1 delayed)
          - generic [ref=e211]:
            - button "Roads" [ref=e212] [cursor=pointer]
            - button "Traffic" [ref=e213] [cursor=pointer]
            - button "Hub Zones" [ref=e214] [cursor=pointer]
        - main [ref=e215]:
          - generic [ref=e216]:
            - complementary [ref=e217]:
              - textbox [ref=e223]:
                - /placeholder: Search vehicle or driver...
              - generic [ref=e224]:
                - button "All (5)" [ref=e225] [cursor=pointer]
                - button "At risk (2)" [ref=e226] [cursor=pointer]
                - button "Delayed (1)" [ref=e227] [cursor=pointer]
              - generic [ref=e228]:
                - generic [ref=e229] [cursor=pointer]:
                  - generic [ref=e230]:
                    - generic [ref=e231]:
                      - generic [ref=e233]: MH-04-GT-2381
                      - generic [ref=e234]: 14ft Eicher
                    - generic [ref=e235]: 42 km/h
                  - generic [ref=e236]:
                    - generic [ref=e237]: Sunil Kadam . Bhiwandi Central → Thane
                    - generic [ref=e238]: 14:15 . 16/18
                - generic [ref=e239] [cursor=pointer]:
                  - generic [ref=e240]:
                    - generic [ref=e241]:
                      - generic [ref=e243]: MH-04-KD-9021
                      - generic [ref=e244]: Tata LPT
                    - generic [ref=e245]: +14m
                  - generic [ref=e246]:
                    - generic [ref=e247]: Rajesh Shinde . Mankoli → Vashi S19
                    - generic [ref=e248]: 15:44 . 8/14
                - generic [ref=e249] [cursor=pointer]:
                  - generic [ref=e250]:
                    - generic [ref=e251]:
                      - generic [ref=e253]: MH-04-AZ-4412
                      - generic [ref=e254]: Bolero Maxi
                    - generic [ref=e255]: 38 km/h
                  - generic [ref=e256]:
                    - generic [ref=e257]: Amit Patil . Bhiwandi → Kalyan E
                    - generic [ref=e258]: 14:40 . 12/15
                - generic [ref=e259] [cursor=pointer]:
                  - generic [ref=e260]:
                    - generic [ref=e261]:
                      - generic [ref=e263]: MH-04-CU-1102
                      - generic [ref=e264]: Tata Ace
                    - generic [ref=e265]: 35 km/h
                  - generic [ref=e266]:
                    - generic [ref=e267]: Vikram Sawant . Bhiwandi → Dombivli
                    - generic [ref=e268]: 14:05 . 14/14
                - generic [ref=e269] [cursor=pointer]:
                  - generic [ref=e270]:
                    - generic [ref=e271]:
                      - generic [ref=e273]: MH-04-ER-8829
                      - generic [ref=e274]: Mahindra Furio
                    - generic [ref=e275]: Idling 8m
                  - generic [ref=e276]:
                    - generic [ref=e277]: Nilesh More . Bhiwandi → Rabale MIDC
                    - generic [ref=e278]: 15:10 . 9/16
            - generic [ref=e279]:
              - generic [ref=e281]:
                - generic:
                  - generic:
                    - button [ref=e282] [cursor=pointer]
                    - button [ref=e288] [cursor=pointer]
                    - button [ref=e293] [cursor=pointer]
                    - button [ref=e298] [cursor=pointer]
                    - button [ref=e303] [cursor=pointer]
                  - generic [ref=e308]:
                    - generic [ref=e311]:
                      - generic [ref=e312]:
                        - generic [ref=e313]: MH-04-GT-2381
                        - generic [ref=e314]: 14ft Eicher
                      - generic [ref=e315]:
                        - generic [ref=e316]: Driver
                        - generic [ref=e317]: Sunil Kadam
                        - generic [ref=e318]: Speed
                        - generic [ref=e319]: 42 km/h
                        - generic [ref=e320]: Progress
                        - generic [ref=e321]: 16/18 stops
                        - generic [ref=e322]: ETA
                        - generic [ref=e323]: 14:15 IST (On time)
                        - generic [ref=e324]: Destination
                        - generic [ref=e325]: Thane West
                      - generic [ref=e326]: "Telematics: Active 4G"
                    - button "Close popup" [ref=e328] [cursor=pointer]: ×
                - generic [ref=e329]:
                  - link "Leaflet" [ref=e330] [cursor=pointer]:
                    - /url: https://leafletjs.com/
                  - text: "| ©"
                  - link "OpenStreetMap" [ref=e335] [cursor=pointer]:
                    - /url: https://www.openstreetmap.org/copyright
                  - text: contributors
              - generic [ref=e336]:
                - paragraph [ref=e337]: Live vehicle locations
                - paragraph [ref=e338]: Select a marker to view vehicle telemetry
              - generic [ref=e339]:
                - generic [ref=e340]: Active
                - generic [ref=e342]: At risk
                - generic [ref=e344]: Delayed
          - generic [ref=e346]:
            - generic [ref=e347]:
              - generic [ref=e348]: AI
              - paragraph [ref=e349]: Consolidate 4 pending Peenya–Bhiwandi shipments ontoMH-04-GT-2381 . capacity 84% . saves 38 km and ₹1,420
            - generic [ref=e350]:
              - button "Dismiss" [ref=e351] [cursor=pointer]
              - button "Approve" [ref=e352] [cursor=pointer]
        - generic [ref=e353]:
          - generic [ref=e354]:
            - generic [ref=e355]:
              - button "Active 5" [ref=e356] [cursor=pointer]:
                - text: Active
                - generic [ref=e357]: "5"
              - button "Pending 2" [ref=e358] [cursor=pointer]:
                - text: Pending
                - generic [ref=e359]: "2"
              - button "Completed 1" [ref=e360] [cursor=pointer]:
                - text: Completed
                - generic [ref=e361]: "1"
              - button "Delayed 1" [ref=e362] [cursor=pointer]:
                - text: Delayed
                - generic [ref=e363]: "1"
            - generic [ref=e364]:
              - textbox "Search dispatch ID, corridor..." [ref=e370]
              - button [ref=e371] [cursor=pointer]
          - region "Active dispatches table" [ref=e376]:
            - table [ref=e378]:
              - rowgroup [ref=e379]:
                - row [ref=e380]:
                  - columnheader "DISPATCH ID" [ref=e381]
                  - columnheader "VEHICLE" [ref=e382]
                  - columnheader "DRIVER" [ref=e383]
                  - columnheader "ORIGIN HUB" [ref=e384]
                  - columnheader "DESTINATION ZONE" [ref=e385]
                  - columnheader "STOPS & PROGRESS" [ref=e386]
                  - columnheader "ETA (IST)" [ref=e387]
                  - columnheader "STATUS" [ref=e388]
                  - columnheader "ACTIONS" [ref=e389]
              - rowgroup [ref=e390]:
                - row [ref=e391]:
                  - cell [ref=e392]:
                    - button "RIQ-261004-0891" [ref=e393] [cursor=pointer]
                  - cell "MH-04-GT-2381 (14ft Eicher)" [ref=e394]:
                    - generic [ref=e395]:
                      - text: MH-04-GT-2381
                      - generic [ref=e396]: (14ft Eicher)
                  - cell "Sunil Kadam" [ref=e397]
                  - cell "Bhiwandi Central Hub" [ref=e398]
                  - cell "Thane West" [ref=e399]
                  - cell "16/18" [ref=e400]
                  - cell "14:15" [ref=e405]
                  - cell "Active" [ref=e406]
                  - cell [ref=e409]:
                    - button "Track" [ref=e410] [cursor=pointer]
                - row [ref=e411]:
                  - cell [ref=e412]:
                    - button "RIQ-261004-0893" [ref=e413] [cursor=pointer]
                  - cell "MH-04-KD-9021 (Tata LPT)" [ref=e414]:
                    - generic [ref=e415]:
                      - text: MH-04-KD-9021
                      - generic [ref=e416]: (Tata LPT)
                  - cell "Rajesh Shinde" [ref=e417]
                  - cell "Mankoli Depot" [ref=e418]
                  - cell "Vashi Sector 19" [ref=e419]
                  - cell "8/14" [ref=e420]
                  - cell "15:44" [ref=e425]
                  - cell "Delayed" [ref=e426]
                  - cell [ref=e429]:
                    - button "Track" [ref=e430] [cursor=pointer]
                - row [ref=e431]:
                  - cell [ref=e432]:
                    - button "RIQ-261004-0892" [ref=e433] [cursor=pointer]
                  - cell "MH-04-AZ-4412 (Bolero Maxi)" [ref=e434]:
                    - generic [ref=e435]:
                      - text: MH-04-AZ-4412
                      - generic [ref=e436]: (Bolero Maxi)
                  - cell "Amit Patil" [ref=e437]
                  - cell "Bhiwandi Central Hub" [ref=e438]
                  - cell "Kalyan East" [ref=e439]
                  - cell "12/15" [ref=e440]
                  - cell "14:40" [ref=e445]
                  - cell "Active" [ref=e446]
                  - cell [ref=e449]:
                    - button "Track" [ref=e450] [cursor=pointer]
                - row [ref=e451]:
                  - cell [ref=e452]:
                    - button "RIQ-261004-0894" [ref=e453] [cursor=pointer]
                  - cell "MH-04-CU-1102 (Tata Ace)" [ref=e454]:
                    - generic [ref=e455]:
                      - text: MH-04-CU-1102
                      - generic [ref=e456]: (Tata Ace)
                  - cell "Vikram Sawant" [ref=e457]
                  - cell "Bhiwandi Central Hub" [ref=e458]
                  - cell "Dombivli MIDC" [ref=e459]
                  - cell "14/14" [ref=e460]
                  - cell "14:05" [ref=e465]
                  - cell "At Risk" [ref=e466]
                  - cell [ref=e469]:
                    - button "Track" [ref=e470] [cursor=pointer]
                - row [ref=e471]:
                  - cell [ref=e472]:
                    - button "RIQ-261004-0895" [ref=e473] [cursor=pointer]
                  - cell "MH-04-ER-8829 (Mahindra Furio)" [ref=e474]:
                    - generic [ref=e475]:
                      - text: MH-04-ER-8829
                      - generic [ref=e476]: (Mahindra Furio)
                  - cell "Nilesh More" [ref=e477]
                  - cell "Bhiwandi Central Hub" [ref=e478]
                  - cell "Rabale MIDC" [ref=e479]
                  - cell "9/16" [ref=e480]
                  - cell "15:10" [ref=e485]
                  - cell "At Risk" [ref=e486]
                  - cell [ref=e489]:
                    - button "Track" [ref=e490] [cursor=pointer]
            - navigation "Table pagination" [ref=e491]:
              - generic [ref=e492]:
                - generic [ref=e493]:
                  - text: Showing
                  - generic [ref=e494]: 1–5
                  - text: of 5
                - generic [ref=e495]:
                  - text: Rows per page
                  - combobox "Rows per page" [ref=e496]:
                    - option "10" [selected]
                    - option "25"
                    - option "50"
              - generic "Pagination pages" [ref=e497]:
                - button "Go to previous page" [disabled] [ref=e498]: Previous
                - button "Go to page 1" [ref=e499]: "1"
                - button "Go to next page" [disabled] [ref=e500]: Next
```

# Test source

```ts
  1   | const { test, expect } = require('@playwright/test');
  2   | const { LoginPage } = require('../Pages/LoginPage');
  3   | const { FleetPage } = require('../Pages/FleetPage');
  4   | 
  5   | // new registration number every time
  6   | const newReg = () => 'TN-10-ZZ-' + String(Date.now()).slice(-4);
  7   | const vehicle = () => ({
  8   |   reg: newReg(), model: 'Tata ACE', payload: '1000', volume: '10', obd: 'OBD-IN-88914-B',
  9   | });
  10  | 
  11  | const negativeVehicle = [
  12  |   ['empty registration number', { reg: '' }],
  13  |   ['empty make and model', { model: '' }],
  14  |   ['empty OBD unit', { obd: '' }],
  15  |   ['zero payload and volume', { payload: '0', volume: '0' }],
  16  | ];
  17  | 
  18  | let login;
  19  | let fleet;
  20  | 
  21  | test.use({ actionTimeout: 30000 });
  22  | 
  23  | // 1 Logout
  24  | test.beforeEach(async ({ page }) => {
  25  |   test.setTimeout(180000);
  26  |   login = new LoginPage(page);
  27  |   fleet = new FleetPage(page);
  28  |   await login.openAndLogout();
  29  | });
  30  | 
  31  | // ---------------- Logout and Login ----------------
  32  | test.describe('Logout and Login', () => {
  33  |   test('Positive - logout shows the sign in page @positive', async () => {
  34  |     await expect(login.signIn).toBeEnabled();
  35  |     await expect(login.orgCode).toHaveValue('');
  36  |   });
  37  | 
  38  |   test('Negative - fleet page should not show the user after logout @negative', async ({ page }) => {
  39  |     await page.goto(new URL('/app/fleet', config.baseUrl).href);
  40  |     await page.waitForTimeout(3000);
  41  |     await expect(page.getByText('TestingTeam')).toHaveCount(0);
  42  |   });
  43  | 
  44  |   test('Negative - wrong password should not open hub page @negative', async () => {
  45  |     await login.login(config.org, config.email, 'Wrong@123');
  46  |     await expect(fleet.hubTitle).toHaveCount(0);
  47  |     await expect(login.password).toHaveValue('Wrong@123');
  48  |   });
  49  | });
  50  | 
  51  | test.describe('After login', () => {
  52  |   // 2 Login
  53  |   test.beforeEach(async () => {
> 54  |     await login.login(config.org, config.email, config.password);
      |                       ^ ReferenceError: config is not defined
  55  |     await expect(fleet.hubTitle).toHaveText('Select operational hub');
  56  |   });
  57  | 
  58  |   // 3 Hub selection
  59  |   test('Positive - both hubs are listed and dashboard opens @positive', async ({ page }) => {
  60  |     await expect(fleet.bhiwandiHub).toHaveText('Bhiwandi central hub');
  61  |     await expect(fleet.pallavaramHub).toHaveCount(1);
  62  |     await expect(fleet.launchButton).toBeEnabled();
  63  |     await fleet.selectHub();
  64  |     await expect(page).toHaveURL(/\/app/);
  65  |   });
  66  | 
  67  |   test.describe('Dashboard', () => {
  68  |     test.beforeEach(async () => {
  69  |       await fleet.selectHub();
  70  |     });
  71  | 
  72  |     // 4 Onboarding
  73  |     test('Positive - complete all onboarding steps @positive', async ({ page }) => {
  74  |       await fleet.onboardingMenu.click();
  75  |       await expect(page).toHaveURL(/onboarding$/);
  76  |       await expect(fleet.orgName).toHaveValue(/.+/);
  77  |       await fleet.continueButton.click();
  78  | 
  79  |       await expect(page).toHaveURL(/onboarding\/fleet/);
  80  |       await fleet.usersButton.click();
  81  | 
  82  |       await expect(page).toHaveURL(/territories/);
  83  |       await fleet.smsCheckbox.uncheck(); // no SMS to drivers
  84  |       await expect(fleet.smsCheckbox).not.toBeChecked();
  85  |       await fleet.rolesButton.click();
  86  | 
  87  |       await expect(page).toHaveURL(/rbac/);
  88  |       await fleet.confirmButton.click();
  89  | 
  90  |       await expect(fleet.completeTitle).toHaveText('Organization Onboarding Complete');
  91  |       // Possible defect: page shows "[object Object]" instead of operating hours
  92  |       await expect.soft(page.getByText('[object Object]')).toHaveCount(0);
  93  |       await fleet.dashboardButton.click();
  94  |       await expect(page).toHaveURL(/\/app/);
  95  |     });
  96  | 
  97  |     test('Negative - empty organization name should not continue @negative', async ({ page }) => {
  98  |       await fleet.onboardingMenu.click();
  99  |       await expect(fleet.orgName).toHaveValue(/.+/); // wait for saved data
  100 |       await fleet.orgName.fill('');
  101 |       await fleet.continueButton.click({ force: true });
  102 |       await page.waitForTimeout(3000);
  103 |       await expect(page).toHaveURL(/onboarding$/);
  104 |     });
  105 | 
  106 |     // 5 Fleet Management
  107 |     test.describe('Fleet Management', () => {
  108 |       test.beforeEach(async () => {
  109 |         await fleet.openFleet();
  110 |       });
  111 | 
  112 |       test('Positive - fleet page opens @positive', async ({ page }) => {
  113 |         await expect(page).toHaveURL(/app\/fleet/);
  114 |         await expect(fleet.addButton).toBeEnabled();
  115 |         await expect(page.getByRole('button', { name: /^All\s*\d+/ })).toHaveText(/\d+/);
  116 |       });
  117 | 
  118 |       test('Positive - filter shows the matching vehicle @positive', async ({ page }) => {
  119 |         await fleet.filterBox.fill('MH-04-JK-5514');
  120 |         await expect(page.getByText('MH-04-JK-5514', { exact: true })).toHaveCount(1);
  121 |       });
  122 | 
  123 |       test('Negative - filter with wrong number shows no vehicle @negative', async ({ page }) => {
  124 |         await fleet.filterBox.fill('XX-00-XX-0000');
  125 |         await expect(page.getByText('MH-04-JK-5514', { exact: true })).toHaveCount(0);
  126 |       });
  127 | 
  128 |       // 6 Add vehicle
  129 |       test('Positive - add a new vehicle @positive', async ({ page }) => {
  130 |         const data = vehicle();
  131 |         await fleet.fillVehicle(data);
  132 |         await expect(fleet.regNumber).toHaveValue(data.reg);
  133 |         await fleet.register();
  134 |         await expect(fleet.popupTitle).toHaveCount(0);
  135 |         await fleet.filterBox.fill(data.reg);
  136 |         await expect(page.getByText(data.reg, { exact: true })).toHaveCount(1);
  137 |       });
  138 | 
  139 |       test('Positive - cancel closes the popup @positive', async () => {
  140 |         await fleet.addButton.click();
  141 |         await fleet.cancelButton.click();
  142 |         await expect(fleet.popupTitle).toHaveCount(0);
  143 |       });
  144 | 
  145 |       // Possible defect: Home Terminal Node box is empty
  146 |       test('Negative - home terminal should not be empty @negative @defect', async () => {
  147 |         await fleet.addButton.click();
  148 |         await expect(fleet.homeTerminal).toHaveValue(/.+/);
  149 |       });
  150 | 
  151 |       for (const [name, change] of negativeVehicle) {
  152 |         test(`Negative - ${name} @negative`, async ({ page }) => {
  153 |           await fleet.fillVehicle({ ...vehicle(), ...change });
  154 |           await fleet.register();
```