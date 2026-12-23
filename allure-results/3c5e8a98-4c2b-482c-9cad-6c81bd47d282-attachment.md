# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> Fleet Management full flow
- Location: tests\fleet.spec.js:7:1

# Error details

```
TimeoutError: locator.fill: Timeout 15000ms exceeded.
Call log:
  - waiting for getByText('Organization code').first().locator('xpath=following::input[1]')

```

# Page snapshot

```yaml
- generic [ref=f1e3]:
  - region "Notifications Alt+T"
  - banner [ref=f1e4]:
    - generic [ref=f1e5]:
      - heading "RouteIQ" [level=2] [ref=f1e14]
      - paragraph [ref=f1e20] [cursor=pointer]: Select hub
    - textbox "Search Vehicles, drivers, orders..." [ref=f1e30]
    - generic [ref=f1e31]:
      - generic [ref=f1e32]:
        - generic [ref=f1e33] [cursor=pointer]: Live GPS
        - button [ref=f1e40] [cursor=pointer]
      - generic [ref=f1e46] [cursor=pointer]:
        - generic [ref=f1e47]: G
        - generic [ref=f1e48]:
          - paragraph [ref=f1e49]: Guest
          - paragraph [ref=f1e50]: Guest
  - generic [ref=f1e55]:
    - complementary [ref=f1e56]:
      - generic [ref=f1e57]:
        - navigation [ref=f1e58]:
          - generic [ref=f1e59]:
            - paragraph [ref=f1e60]: Operations
            - link "Operations Dashboard" [ref=f1e61] [cursor=pointer]:
              - /url: ""
            - link "Order & Staging" [ref=f1e69] [cursor=pointer]:
              - /url: /app/orders
            - link "Route Optimization" [ref=f1e76] [cursor=pointer]:
              - /url: /app/optimization
            - link "Dispatch Board" [ref=f1e81] [cursor=pointer]:
              - /url: /app/dispatch
            - link "Live Fleet Tracking" [ref=f1e85] [cursor=pointer]:
              - /url: /app/tracking
          - generic [ref=f1e94]:
            - paragraph [ref=f1e95]: Decision support
            - link "Exceptions & Recovery" [ref=f1e96] [cursor=pointer]:
              - /url: /app/exceptions
            - link "SLA Monitoring" [ref=f1e101] [cursor=pointer]:
              - /url: /app/sla
            - link "Demand Forecast" [ref=f1e106] [cursor=pointer]:
              - /url: /app/forecast
          - generic [ref=f1e112]:
            - paragraph [ref=f1e113]: Assets
            - link "Fleet Management" [ref=f1e114] [cursor=pointer]:
              - /url: /app/fleet
            - link "Customer & Geofences" [ref=f1e122] [cursor=pointer]:
              - /url: /app/customers
            - link "Driver Management" [ref=f1e130] [cursor=pointer]:
              - /url: /app/drivermgmt
          - generic [ref=f1e135]:
            - paragraph [ref=f1e136]: Governance
            - link "Analytics & Pilot Report" [ref=f1e137] [cursor=pointer]:
              - /url: /app/analytics
            - link "Audit & Compliance Log" [ref=f1e142] [cursor=pointer]:
              - /url: /app/audit
            - link "Integrations & Webhooks" [ref=f1e148] [cursor=pointer]:
              - /url: /app/integrations
            - link "Alert rules & Routing" [ref=f1e154] [cursor=pointer]:
              - /url: /app/alerts
            - link "Billing & Enterprise Plan" [ref=f1e158] [cursor=pointer]:
              - /url: /app/billing
        - link "Onbording" [ref=f1e163] [cursor=pointer]:
          - /url: /auth/onboarding
      - button [ref=f1e171] [cursor=pointer]
    - main [ref=f1e176]:
      - generic [ref=f1e177]:
        - generic [ref=f1e178]:
          - generic [ref=f1e179]:
            - generic [ref=f1e180]: Vehicle Fleet Telematics
            - generic [ref=f1e181]: 12s GPS delay
          - generic [ref=f1e183]:
            - heading "Operations dashboard" [level=1] [ref=f1e184]
            - generic [ref=f1e185]:
              - generic [ref=f1e186]:
                - paragraph [ref=f1e187]: Active
                - paragraph [ref=f1e188]:
                  - text: "5"
                  - generic [ref=f1e189]: / 5
              - generic [ref=f1e190]:
                - paragraph [ref=f1e191]: On-time
                - paragraph [ref=f1e192]: 94.6%
              - generic [ref=f1e193]:
                - paragraph [ref=f1e194]: Pending
                - paragraph [ref=f1e195]: "2"
              - generic [ref=f1e196]:
                - paragraph [ref=f1e197]: Exceptions
                - paragraph [ref=f1e198]:
                  - text: "3"
                  - generic [ref=f1e199]: (2 at risk · 1 delayed)
          - generic [ref=f1e200]:
            - button "Roads" [ref=f1e201] [cursor=pointer]
            - button "Traffic" [ref=f1e202] [cursor=pointer]
            - button "Hub Zones" [ref=f1e203] [cursor=pointer]
        - main [ref=f1e204]:
          - generic [ref=f1e205]:
            - complementary [ref=f1e206]:
              - textbox [ref=f1e212]:
                - /placeholder: Search vehicle or driver...
              - generic [ref=f1e213]:
                - button "All (5)" [ref=f1e214] [cursor=pointer]
                - button "At risk (2)" [ref=f1e215] [cursor=pointer]
                - button "Delayed (1)" [ref=f1e216] [cursor=pointer]
              - generic [ref=f1e217]:
                - generic [ref=f1e218] [cursor=pointer]:
                  - generic [ref=f1e219]:
                    - generic [ref=f1e220]:
                      - generic [ref=f1e222]: MH-04-GT-2381
                      - generic [ref=f1e223]: 14ft Eicher
                    - generic [ref=f1e224]: 42 km/h
                  - generic [ref=f1e225]:
                    - generic [ref=f1e226]: Sunil Kadam . Bhiwandi Central → Thane
                    - generic [ref=f1e227]: 14:15 . 16/18
                - generic [ref=f1e228] [cursor=pointer]:
                  - generic [ref=f1e229]:
                    - generic [ref=f1e230]:
                      - generic [ref=f1e232]: MH-04-KD-9021
                      - generic [ref=f1e233]: Tata LPT
                    - generic [ref=f1e234]: +14m
                  - generic [ref=f1e235]:
                    - generic [ref=f1e236]: Rajesh Shinde . Mankoli → Vashi S19
                    - generic [ref=f1e237]: 15:44 . 8/14
                - generic [ref=f1e238] [cursor=pointer]:
                  - generic [ref=f1e239]:
                    - generic [ref=f1e240]:
                      - generic [ref=f1e242]: MH-04-AZ-4412
                      - generic [ref=f1e243]: Bolero Maxi
                    - generic [ref=f1e244]: 38 km/h
                  - generic [ref=f1e245]:
                    - generic [ref=f1e246]: Amit Patil . Bhiwandi → Kalyan E
                    - generic [ref=f1e247]: 14:40 . 12/15
                - generic [ref=f1e248] [cursor=pointer]:
                  - generic [ref=f1e249]:
                    - generic [ref=f1e250]:
                      - generic [ref=f1e252]: MH-04-CU-1102
                      - generic [ref=f1e253]: Tata Ace
                    - generic [ref=f1e254]: 35 km/h
                  - generic [ref=f1e255]:
                    - generic [ref=f1e256]: Vikram Sawant . Bhiwandi → Dombivli
                    - generic [ref=f1e257]: 14:05 . 14/14
                - generic [ref=f1e258] [cursor=pointer]:
                  - generic [ref=f1e259]:
                    - generic [ref=f1e260]:
                      - generic [ref=f1e262]: MH-04-ER-8829
                      - generic [ref=f1e263]: Mahindra Furio
                    - generic [ref=f1e264]: Idling 8m
                  - generic [ref=f1e265]:
                    - generic [ref=f1e266]: Nilesh More . Bhiwandi → Rabale MIDC
                    - generic [ref=f1e267]: 15:10 . 9/16
            - generic [ref=f1e268]:
              - generic [ref=f1e270]:
                - generic:
                  - generic:
                    - button [ref=f1e271] [cursor=pointer]
                    - button [ref=f1e277] [cursor=pointer]
                    - button [ref=f1e282] [cursor=pointer]
                    - button [ref=f1e287] [cursor=pointer]
                    - button [ref=f1e292] [cursor=pointer]
                  - generic [ref=f1e297]:
                    - generic [ref=f1e300]:
                      - generic [ref=f1e301]:
                        - generic [ref=f1e302]: MH-04-GT-2381
                        - generic [ref=f1e303]: 14ft Eicher
                      - generic [ref=f1e304]:
                        - generic [ref=f1e305]: Driver
                        - generic [ref=f1e306]: Sunil Kadam
                        - generic [ref=f1e307]: Speed
                        - generic [ref=f1e308]: 42 km/h
                        - generic [ref=f1e309]: Progress
                        - generic [ref=f1e310]: 16/18 stops
                        - generic [ref=f1e311]: ETA
                        - generic [ref=f1e312]: 14:15 IST (On time)
                        - generic [ref=f1e313]: Destination
                        - generic [ref=f1e314]: Thane West
                      - generic [ref=f1e315]: "Telematics: Active 4G"
                    - button "Close popup" [ref=f1e317] [cursor=pointer]: ×
                - generic [ref=f1e318]:
                  - link "Leaflet" [ref=f1e319] [cursor=pointer]:
                    - /url: https://leafletjs.com/
                  - text: "| ©"
                  - link "OpenStreetMap" [ref=f1e324] [cursor=pointer]:
                    - /url: https://www.openstreetmap.org/copyright
                  - text: contributors
              - generic [ref=f1e325]:
                - paragraph [ref=f1e326]: Live vehicle locations
                - paragraph [ref=f1e327]: Select a marker to view vehicle telemetry
              - generic [ref=f1e328]:
                - generic [ref=f1e329]: Active
                - generic [ref=f1e331]: At risk
                - generic [ref=f1e333]: Delayed
          - generic [ref=f1e335]:
            - generic [ref=f1e336]:
              - generic [ref=f1e337]: AI
              - paragraph [ref=f1e338]: Consolidate 4 pending Peenya–Bhiwandi shipments ontoMH-04-GT-2381 . capacity 84% . saves 38 km and ₹1,420
            - generic [ref=f1e339]:
              - button "Dismiss" [ref=f1e340] [cursor=pointer]
              - button "Approve" [ref=f1e341] [cursor=pointer]
        - generic [ref=f1e342]:
          - generic [ref=f1e343]:
            - generic [ref=f1e344]:
              - button "Active 5" [ref=f1e345] [cursor=pointer]:
                - text: Active
                - generic [ref=f1e346]: "5"
              - button "Pending 2" [ref=f1e347] [cursor=pointer]:
                - text: Pending
                - generic [ref=f1e348]: "2"
              - button "Completed 1" [ref=f1e349] [cursor=pointer]:
                - text: Completed
                - generic [ref=f1e350]: "1"
              - button "Delayed 1" [ref=f1e351] [cursor=pointer]:
                - text: Delayed
                - generic [ref=f1e352]: "1"
            - generic [ref=f1e353]:
              - textbox "Search dispatch ID, corridor..." [ref=f1e359]
              - button [ref=f1e360] [cursor=pointer]
          - region "Active dispatches table" [ref=f1e365]:
            - table [ref=f1e367]:
              - rowgroup [ref=f1e368]:
                - row [ref=f1e369]:
                  - columnheader "DISPATCH ID" [ref=f1e370]
                  - columnheader "VEHICLE" [ref=f1e371]
                  - columnheader "DRIVER" [ref=f1e372]
                  - columnheader "ORIGIN HUB" [ref=f1e373]
                  - columnheader "DESTINATION ZONE" [ref=f1e374]
                  - columnheader "STOPS & PROGRESS" [ref=f1e375]
                  - columnheader "ETA (IST)" [ref=f1e376]
                  - columnheader "STATUS" [ref=f1e377]
                  - columnheader "ACTIONS" [ref=f1e378]
              - rowgroup [ref=f1e379]:
                - row [ref=f1e380]:
                  - cell [ref=f1e381]:
                    - button "RIQ-261004-0891" [ref=f1e382] [cursor=pointer]
                  - cell "MH-04-GT-2381 (14ft Eicher)" [ref=f1e383]:
                    - generic [ref=f1e384]:
                      - text: MH-04-GT-2381
                      - generic [ref=f1e385]: (14ft Eicher)
                  - cell "Sunil Kadam" [ref=f1e386]
                  - cell "Bhiwandi Central Hub" [ref=f1e387]
                  - cell "Thane West" [ref=f1e388]
                  - cell "16/18" [ref=f1e389]
                  - cell "14:15" [ref=f1e394]
                  - cell "Active" [ref=f1e395]
                  - cell [ref=f1e398]:
                    - button "Track" [ref=f1e399] [cursor=pointer]
                - row [ref=f1e400]:
                  - cell [ref=f1e401]:
                    - button "RIQ-261004-0893" [ref=f1e402] [cursor=pointer]
                  - cell "MH-04-KD-9021 (Tata LPT)" [ref=f1e403]:
                    - generic [ref=f1e404]:
                      - text: MH-04-KD-9021
                      - generic [ref=f1e405]: (Tata LPT)
                  - cell "Rajesh Shinde" [ref=f1e406]
                  - cell "Mankoli Depot" [ref=f1e407]
                  - cell "Vashi Sector 19" [ref=f1e408]
                  - cell "8/14" [ref=f1e409]
                  - cell "15:44" [ref=f1e414]
                  - cell "Delayed" [ref=f1e415]
                  - cell [ref=f1e418]:
                    - button "Track" [ref=f1e419] [cursor=pointer]
                - row [ref=f1e420]:
                  - cell [ref=f1e421]:
                    - button "RIQ-261004-0892" [ref=f1e422] [cursor=pointer]
                  - cell "MH-04-AZ-4412 (Bolero Maxi)" [ref=f1e423]:
                    - generic [ref=f1e424]:
                      - text: MH-04-AZ-4412
                      - generic [ref=f1e425]: (Bolero Maxi)
                  - cell "Amit Patil" [ref=f1e426]
                  - cell "Bhiwandi Central Hub" [ref=f1e427]
                  - cell "Kalyan East" [ref=f1e428]
                  - cell "12/15" [ref=f1e429]
                  - cell "14:40" [ref=f1e434]
                  - cell "Active" [ref=f1e435]
                  - cell [ref=f1e438]:
                    - button "Track" [ref=f1e439] [cursor=pointer]
                - row [ref=f1e440]:
                  - cell [ref=f1e441]:
                    - button "RIQ-261004-0894" [ref=f1e442] [cursor=pointer]
                  - cell "MH-04-CU-1102 (Tata Ace)" [ref=f1e443]:
                    - generic [ref=f1e444]:
                      - text: MH-04-CU-1102
                      - generic [ref=f1e445]: (Tata Ace)
                  - cell "Vikram Sawant" [ref=f1e446]
                  - cell "Bhiwandi Central Hub" [ref=f1e447]
                  - cell "Dombivli MIDC" [ref=f1e448]
                  - cell "14/14" [ref=f1e449]
                  - cell "14:05" [ref=f1e454]
                  - cell "At Risk" [ref=f1e455]
                  - cell [ref=f1e458]:
                    - button "Track" [ref=f1e459] [cursor=pointer]
                - row [ref=f1e460]:
                  - cell [ref=f1e461]:
                    - button "RIQ-261004-0895" [ref=f1e462] [cursor=pointer]
                  - cell "MH-04-ER-8829 (Mahindra Furio)" [ref=f1e463]:
                    - generic [ref=f1e464]:
                      - text: MH-04-ER-8829
                      - generic [ref=f1e465]: (Mahindra Furio)
                  - cell "Nilesh More" [ref=f1e466]
                  - cell "Bhiwandi Central Hub" [ref=f1e467]
                  - cell "Rabale MIDC" [ref=f1e468]
                  - cell "9/16" [ref=f1e469]
                  - cell "15:10" [ref=f1e474]
                  - cell "At Risk" [ref=f1e475]
                  - cell [ref=f1e478]:
                    - button "Track" [ref=f1e479] [cursor=pointer]
            - navigation "Table pagination" [ref=f1e480]:
              - generic [ref=f1e481]:
                - generic [ref=f1e482]:
                  - text: Showing
                  - generic [ref=f1e483]: 1–5
                  - text: of 5
                - generic [ref=f1e484]:
                  - text: Rows per page
                  - combobox "Rows per page" [ref=f1e485]:
                    - option "10" [selected]
                    - option "25"
                    - option "50"
              - generic "Pagination pages" [ref=f1e486]:
                - button "Go to previous page" [disabled] [ref=f1e487]: Previous
                - button "Go to page 1" [ref=f1e488]: "1"
                - button "Go to next page" [disabled] [ref=f1e489]: Next
```

# Test source

```ts
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | const URL = 'https://dpi2n8geyjp6x.cloudfront.net/';
  4  | 
  5  | class FleetPage {
  6  |   constructor(page) {
  7  |     this.page = page;
  8  |   }
  9  | 
  10 |   // get the box that comes after a label
  11 |   box(label, tag = 'input') {
  12 |     return this.page.getByText(label).first().locator(`xpath=following::${tag}[1]`);
  13 |   }
  14 | 
  15 |   // get the row of one vehicle
  16 |   row(reg) {
  17 |     return this.page.locator(`xpath=//*[text()='${reg}']/ancestor::*[.//*[contains(@title,'Delete') or contains(@aria-label,'Delete')]][1]`);
  18 |   }
  19 | 
  20 |   // step 1: logout (remove old login)
  21 |   async logout() {
  22 |     await this.page.context().clearCookies();
  23 |     await this.page.goto(URL);
  24 |     await this.page.evaluate(() => { localStorage.clear(); sessionStorage.clear(); });
  25 |   }
  26 | 
  27 |   async signIn(password = 'Testing@123456') {
  28 |     await this.page.goto(URL);
> 29 |     await this.box('Organization code').fill('MAH-LOGIX');
     |                                         ^ TimeoutError: locator.fill: Timeout 15000ms exceeded.
  30 |     await this.box('Work email').fill('testingteamkiaq@gmail.com');
  31 |     await this.box('Password').fill(password);
  32 |     await this.page.getByRole('button', { name: /^Sign in/ }).click();
  33 |   }
  34 | 
  35 |   // login and select hub
  36 |   async login() {
  37 |     await this.signIn();
  38 |     await this.page.getByText('Bhiwandi central hub').first().click();
  39 |     await this.page.getByRole('button', { name: /Launch Operations Dashboard/ }).click();
  40 |   }
  41 | 
  42 |   async clickFleetMenu() {
  43 |     await this.page.getByText('Fleet Management').first().click();
  44 |     await expect(this.page.getByRole('button', { name: /Add vehicle/ })).toBeVisible();
  45 |   }
  46 | 
  47 |   async openFleet() {
  48 |     await this.login();
  49 |     await this.clickFleetMenu();
  50 |   }
  51 | 
  52 |   async completeOnboarding() {
  53 |     await this.page.getByText(/Onbo(a)?rding/).first().click();
  54 |     await this.page.getByRole('button', { name: /^Continue/ }).click();
  55 |     await this.page.getByRole('button', { name: /Continue to Users/ }).click();
  56 | 
  57 |     await expect(this.page).toHaveURL(/territories/);
  58 |     await this.page.getByRole('checkbox').last().uncheck(); // no SMS to drivers
  59 |     await this.page.getByRole('button', { name: /Continue to roles/ }).click();
  60 | 
  61 |     await this.page.getByRole('button', { name: /Confirm Roles/ }).click();
  62 |     await this.page.getByRole('button', { name: /Enter Operations Dashboard/ }).click();
  63 |   }
  64 | 
  65 |   async fillVehicle(reg, model) {
  66 |     await this.page.getByRole('button', { name: /Add vehicle/ }).click();
  67 |     await this.box(/registration number/i).fill(reg);
  68 |     await this.box(/make & model/i).fill(model);
  69 |     await this.page.getByRole('button', { name: 'Diesel', exact: true }).click();
  70 |     await this.box(/payload capacity/i).fill('1000');
  71 |     await this.box(/volumetric capacity/i).fill('10');
  72 |     await this.box(/body type/i, 'select').selectOption({ label: 'Dry Van' });
  73 |     await this.box(/OBD-II telematics unit/i).fill('OBD-IN-88914-B');
  74 |     await this.box(/initial odometer/i).fill('0');
  75 |     await this.box(/fuel calibration/i).fill('100');
  76 |     await this.box(/primary driver/i, 'select').selectOption({ label: 'Unassigned' });
  77 |     await this.page.locator("//select[option[contains(.,'Add corridor')]]").selectOption({ label: 'Pune' });
  78 |   }
  79 | 
  80 |   async deleteVehicle(reg) {
  81 |     this.page.once('dialog', dialog => dialog.accept());
  82 |     await this.row(reg).locator("[title*='Delete'], [aria-label*='Delete']").click();
  83 |     await this.page.waitForTimeout(1000);
  84 |     const ok = this.page.getByRole('button', { name: /^(Delete|Confirm|Yes|OK)$/ });
  85 |     if (await ok.isVisible()) await ok.click();
  86 |   }
  87 | }
  88 | 
  89 | module.exports = { FleetPage };
  90 | 
```