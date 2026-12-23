# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> Fleet Management full flow
- Location: tests\fleet.spec.js:6:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('button', { name: /^Sign in/ }).or(getByText('TestingTeam').first()).first()
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByRole('button', { name: /^Sign in/ }).or(getByText('TestingTeam').first()).first() with timeout 30000ms
  - waiting for getByRole('button', { name: /^Sign in/ }).or(getByText('TestingTeam').first()).first()
  - Test ended.

```

```yaml
- region "Notifications Alt+T"
- banner:
  - img
  - heading "RouteIQ" [level=2]
  - img
  - paragraph: Select hub
  - img
  - img
  - textbox "Search Vehicles, drivers, orders..."
  - text: Live GPS
  - img
  - button
  - text: G
  - paragraph: Guest
  - paragraph: Guest
  - img
- complementary:
  - navigation:
    - paragraph: Operations
    - link "Operations Dashboard":
      - /url: /app/dashboard
    - link "Order & Staging":
      - /url: /app/orders
    - link "Route Optimization":
      - /url: /app/optimization
    - link "Dispatch Board":
      - /url: /app/dispatch
    - link "Live Fleet Tracking":
      - /url: /app/tracking
    - paragraph: Decision support
    - link "Exceptions & Recovery":
      - /url: /app/exceptions
    - link "SLA Monitoring":
      - /url: /app/sla
    - link "Demand Forecast":
      - /url: /app/forecast
    - paragraph: Assets
    - link "Fleet Management":
      - /url: /app/fleet
    - link "Customer & Geofences":
      - /url: /app/customers
    - link "Driver Management":
      - /url: /app/drivermgmt
      - img
      - text: Driver Management
    - paragraph: Governance
    - link "Analytics & Pilot Report":
      - /url: /app/analytics
    - link "Audit & Compliance Log":
      - /url: /app/audit
    - link "Integrations & Webhooks":
      - /url: /app/integrations
    - link "Alert rules & Routing":
      - /url: /app/alerts
    - link "Billing & Enterprise Plan":
      - /url: /app/billing
  - link "Onbording":
    - /url: /auth/onboarding
    - img
    - text: Onbording
  - button
- main:
  - text: Vehicle Fleet Telematics 12s GPS delay
  - heading "Operations dashboard" [level=1]
  - paragraph: Active
  - paragraph: 5 / 5
  - paragraph: On-time
  - paragraph: 94.6%
  - paragraph: Pending
  - paragraph: "2"
  - paragraph: Exceptions
  - paragraph: 3 (2 at risk · 1 delayed)
  - button "Roads"
  - button "Traffic"
  - button "Hub Zones"
  - main:
    - complementary:
      - img
      - textbox:
        - /placeholder: Search vehicle or driver...
      - button "All (5)"
      - button "At risk (2)"
      - button "Delayed (1)"
      - text: MH-04-GT-2381 14ft Eicher 42 km/h Sunil Kadam . Bhiwandi Central → Thane 14:15 . 16/18 MH-04-KD-9021 Tata LPT +14m Rajesh Shinde . Mankoli → Vashi S19 15:44 . 8/14 MH-04-AZ-4412 Bolero Maxi 38 km/h Amit Patil . Bhiwandi → Kalyan E 14:40 . 12/15 MH-04-CU-1102 Tata Ace 35 km/h Vikram Sawant . Bhiwandi → Dombivli 14:05 . 14/14 MH-04-ER-8829 Mahindra Furio Idling 8m Nilesh More . Bhiwandi → Rabale MIDC 15:10 . 9/16
    - button:
      - img
    - button:
      - img
    - button:
      - img
    - button:
      - img
    - button:
      - img
    - text: "MH-04-GT-2381 14ft Eicher Driver Sunil Kadam Speed 42 km/h Progress 16/18 stops ETA 14:15 IST (On time) Destination Thane West Telematics: Active 4G"
    - button "Close popup"
    - link "Leaflet":
      - /url: https://leafletjs.com
    - text: ©
    - link "OpenStreetMap":
      - /url: https://www.openstreetmap.org/copyright
    - text: contributors
    - paragraph: Live vehicle locations
    - paragraph: Select a marker to view vehicle telemetry
    - text: Active At risk Delayed AI
    - paragraph: Consolidate 4 pending Peenya–Bhiwandi shipments onto MH-04-GT-2381 . capacity 84% . saves 38 km and ₹1,420
    - button "Dismiss"
    - button "Approve"
  - button "Active 5"
  - button "Pending 2"
  - button "Completed 1"
  - button "Delayed 1"
  - img
  - textbox "Search dispatch ID, corridor..."
  - button
  - region "Active dispatches table":
    - table:
      - rowgroup:
        - row "DISPATCH ID VEHICLE DRIVER ORIGIN HUB DESTINATION ZONE STOPS & PROGRESS ETA (IST) STATUS ACTIONS":
          - columnheader "DISPATCH ID"
          - columnheader "VEHICLE"
          - columnheader "DRIVER"
          - columnheader "ORIGIN HUB"
          - columnheader "DESTINATION ZONE"
          - columnheader "STOPS & PROGRESS"
          - columnheader "ETA (IST)"
          - columnheader "STATUS"
          - columnheader "ACTIONS"
      - rowgroup:
        - row "RIQ-261004-0891 MH-04-GT-2381 (14ft Eicher) Sunil Kadam Bhiwandi Central Hub Thane West 16/18 14:15 Active Track":
          - cell "RIQ-261004-0891":
            - button "RIQ-261004-0891"
          - cell "MH-04-GT-2381 (14ft Eicher)"
          - cell "Sunil Kadam"
          - cell "Bhiwandi Central Hub"
          - cell "Thane West"
          - cell "16/18"
          - cell "14:15"
          - cell "Active"
          - cell "Track":
            - button "Track"
        - row "RIQ-261004-0893 MH-04-KD-9021 (Tata LPT) Rajesh Shinde Mankoli Depot Vashi Sector 19 8/14 15:44 Delayed Track":
          - cell "RIQ-261004-0893":
            - button "RIQ-261004-0893"
          - cell "MH-04-KD-9021 (Tata LPT)"
          - cell "Rajesh Shinde"
          - cell "Mankoli Depot"
          - cell "Vashi Sector 19"
          - cell "8/14"
          - cell "15:44"
          - cell "Delayed"
          - cell "Track":
            - button "Track"
        - row "RIQ-261004-0892 MH-04-AZ-4412 (Bolero Maxi) Amit Patil Bhiwandi Central Hub Kalyan East 12/15 14:40 Active Track":
          - cell "RIQ-261004-0892":
            - button "RIQ-261004-0892"
          - cell "MH-04-AZ-4412 (Bolero Maxi)"
          - cell "Amit Patil"
          - cell "Bhiwandi Central Hub"
          - cell "Kalyan East"
          - cell "12/15"
          - cell "14:40"
          - cell "Active"
          - cell "Track":
            - button "Track"
        - row "RIQ-261004-0894 MH-04-CU-1102 (Tata Ace) Vikram Sawant Bhiwandi Central Hub Dombivli MIDC 14/14 14:05 At Risk Track":
          - cell "RIQ-261004-0894":
            - button "RIQ-261004-0894"
          - cell "MH-04-CU-1102 (Tata Ace)"
          - cell "Vikram Sawant"
          - cell "Bhiwandi Central Hub"
          - cell "Dombivli MIDC"
          - cell "14/14"
          - cell "14:05"
          - cell "At Risk"
          - cell "Track":
            - button "Track"
        - row "RIQ-261004-0895 MH-04-ER-8829 (Mahindra Furio) Nilesh More Bhiwandi Central Hub Rabale MIDC 9/16 15:10 At Risk Track":
          - cell "RIQ-261004-0895":
            - button "RIQ-261004-0895"
          - cell "MH-04-ER-8829 (Mahindra Furio)"
          - cell "Nilesh More"
          - cell "Bhiwandi Central Hub"
          - cell "Rabale MIDC"
          - cell "9/16"
          - cell "15:10"
          - cell "At Risk"
          - cell "Track":
            - button "Track"
    - navigation "Table pagination":
      - text: Showing 1–5 of 5 Rows per page
      - combobox "Rows per page":
        - option "10" [selected]
        - option "25"
        - option "50"
      - button "Go to previous page" [disabled]: Previous
      - button "Go to page 1": "1"
      - button "Go to next page" [disabled]: Next
```

# Test source

```ts
  1   | const { expect } = require('@playwright/test');
  2   | 
  3   | const URL = 'https://dpi2n8geyjp6x.cloudfront.net/';
  4   | 
  5   | class FleetPage {
  6   |   constructor(page) {
  7   |     this.page = page;
  8   |   }
  9   | 
  10  |   // get the box that comes after a label
  11  |   box(label, tag = 'input') {
  12  |     return this.page.getByText(label).first().locator(`xpath=following::${tag}[1]`);
  13  |   }
  14  | 
  15  |   // get the row of one vehicle
  16  |   row(reg) {
  17  |     return this.page.locator(`xpath=//*[text()='${reg}']/ancestor::*[.//*[contains(@title,'Delete') or contains(@aria-label,'Delete')]][1]`);
  18  |   }
  19  | 
  20  |   // step 1: logout (the link may open the dashboard directly)
  21  |   async logout() {
  22  |     await this.page.goto(URL);
  23  |     const signInButton = this.page.getByRole('button', { name: /^Sign in/ });
  24  |     const userName = this.page.getByText('TestingTeam').first();
  25  | 
  26  |     // wait until sign in page or dashboard is shown
> 27  |     await expect(signInButton.or(userName).first()).toBeVisible({ timeout: 30000 });
      |                                                     ^ Error: expect(locator).toBeVisible() failed
  28  | 
  29  |     if (await userName.isVisible()) {
  30  |       await userName.click(); // open the top right menu
  31  |       await this.page.getByText(/log\s?out|sign\s?out/i).first().click();
  32  |     }
  33  |     await expect(signInButton).toBeVisible();
  34  |   }
  35  | 
  36  |   async signIn(password = 'Testing@123456') {
  37  |     await this.page.goto(URL);
  38  |     await this.box('Organization code').fill('MAH-LOGIX');
  39  |     await this.box('Work email').fill('testingteamkiaq@gmail.com');
  40  |     await this.box('Password').fill(password);
  41  |     await this.page.getByRole('button', { name: /^Sign in/ }).click();
  42  |   }
  43  | 
  44  |   // login and select hub
  45  |   async login() {
  46  |     await this.signIn();
  47  |     await this.page.getByText('Bhiwandi central hub').first().click();
  48  |     await this.page.getByRole('button', { name: /Launch Operations Dashboard/ }).click();
  49  |   }
  50  | 
  51  |   async clickFleetMenu() {
  52  |     await this.page.getByText('Fleet Management').first().click();
  53  |     await expect(this.page.getByRole('button', { name: /Add vehicle/ })).toBeVisible();
  54  |   }
  55  | 
  56  |   async openFleet() {
  57  |     await this.login();
  58  |     await this.clickFleetMenu();
  59  |   }
  60  | 
  61  |   async completeOnboarding() {
  62  |     await this.page.getByText(/Onbo(a)?rding/).first().click();
  63  | 
  64  |     await expect(this.page).toHaveURL(/onboarding/);
  65  |     await this.page.getByRole('button', { name: /^Continue/ }).click(); // step 1
  66  | 
  67  |     await expect(this.page).toHaveURL(/onboarding\/fleet/);
  68  |     await this.page.getByRole('button', { name: /Continue to Users/ }).click(); // step 2
  69  | 
  70  |     await expect(this.page).toHaveURL(/territories/);
  71  |     const sms = this.page.getByRole('checkbox').last();
  72  |     if (await sms.isVisible()) await sms.uncheck(); // no SMS to drivers
  73  |     await this.page.getByRole('button', { name: /Continue to roles/ }).click(); // step 3
  74  | 
  75  |     await expect(this.page).toHaveURL(/rbac/);
  76  |     await this.page.getByRole('button', { name: /Confirm Roles/ }).click(); // step 4
  77  | 
  78  |     await this.page.getByRole('button', { name: /Enter Operations Dashboard/ }).click();
  79  |   }
  80  | 
  81  |   async fillVehicle(reg, model) {
  82  |     await this.page.getByRole('button', { name: /Add vehicle/ }).click();
  83  |     await this.box(/registration number/i).fill(reg);
  84  |     await this.box(/make & model/i).fill(model);
  85  |     await this.page.getByRole('button', { name: 'Diesel', exact: true }).click();
  86  |     await this.box(/payload capacity/i).fill('1000');
  87  |     await this.box(/volumetric capacity/i).fill('10');
  88  |     await this.box(/body type/i, 'select').selectOption({ label: 'Dry Van' });
  89  |     await this.box(/OBD-II telematics unit/i).fill('OBD-IN-88914-B');
  90  |     await this.box(/initial odometer/i).fill('0');
  91  |     await this.box(/fuel calibration/i).fill('100');
  92  |     await this.box(/primary driver/i, 'select').selectOption({ label: 'Unassigned' });
  93  |     await this.page.locator("//select[option[contains(.,'Add corridor')]]").selectOption({ label: 'Pune' });
  94  |   }
  95  | 
  96  |   async deleteVehicle(reg) {
  97  |     this.page.once('dialog', dialog => dialog.accept());
  98  |     await this.row(reg).locator("[title*='Delete'], [aria-label*='Delete']").click();
  99  |     await this.page.waitForTimeout(1000);
  100 |     const ok = this.page.getByRole('button', { name: /^(Delete|Confirm|Yes|OK)$/ });
  101 |     if (await ok.isVisible()) await ok.click();
  102 |   }
  103 | }
  104 | 
  105 | module.exports = { FleetPage };
```