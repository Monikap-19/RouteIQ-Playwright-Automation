# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> Logout, login, onboarding and add vehicle
- Location: tests\fleet.spec.js:6:1

# Error details

```
Error: expect(locator).toBeEnabled() failed

Locator: getByRole('button', { name: /^Sign in/ })
Expected: enabled
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeEnabled" getByRole('button', { name: /^Sign in/ }) with timeout 5000ms
  - waiting for getByRole('button', { name: /^Sign in/ })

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
  - dialog:
    - img
    - heading "Confirm Logout" [level=1]
    - paragraph: End current session
    - button
    - paragraph: Are you sure you want to logout from RouteIQ
    - button "Cancel"
    - button "Yes, Logout"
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
  15 |   // 1 Logout (app may open as Guest, TestingTeam or sign in page)
  16 |   async logout() {
  17 |     await this.page.goto(URL);
  18 |     const signIn = this.page.getByRole('button', { name: /^Sign in/ });
  19 |     const user = this.page.getByText(/^(Guest|TestingTeam)$/).first();
  20 |     await expect(signIn.or(user).first()).toBeVisible({ timeout: 30000 });
  21 | 
  22 |     if (await user.isVisible()) {
  23 |       await user.click();
  24 |       await this.page.getByText('Logout', { exact: true }).click();
  25 |     }
> 26 |     await expect(signIn).toBeEnabled();
     |                          ^ Error: expect(locator).toBeEnabled() failed
  27 |   }
  28 | 
  29 |   // 2 Login
  30 |   async login() {
  31 |     await this.box('Organization code').fill('MAH-LOGIX');
  32 |     await this.box('Work email').fill('testingteamkiaq@gmail.com');
  33 |     await this.box('Password').fill('Testing@123456');
  34 |     await this.page.getByRole('button', { name: /^Sign in/ }).click();
  35 |   }
  36 | 
  37 |   // 3 Hub select
  38 |   async selectHub() {
  39 |     await this.page.getByText('Bhiwandi central hub').first().click();
  40 |     await this.page.getByRole('button', { name: /Launch Operations Dashboard/ }).click();
  41 |   }
  42 | 
  43 |   // 4 and 5 Onboarding with continue buttons
  44 |   async onboarding() {
  45 |     await this.page.getByText(/Onbo(a)?rding/).first().click();
  46 | 
  47 |     await expect(this.page).toHaveURL(/onboarding$/);
  48 |     await this.page.getByRole('button', { name: /^Continue/ }).click();
  49 | 
  50 |     await expect(this.page).toHaveURL(/onboarding\/fleet/);
  51 |     await this.page.getByRole('button', { name: /Continue to Users/ }).click();
  52 | 
  53 |     await expect(this.page).toHaveURL(/territories/);
  54 |     await this.page.getByRole('checkbox').last().uncheck(); // no SMS to drivers
  55 |     await this.page.getByRole('button', { name: /Continue to roles/ }).click();
  56 | 
  57 |     await expect(this.page).toHaveURL(/rbac/);
  58 |     await this.page.getByRole('button', { name: /Confirm Roles/ }).click();
  59 | 
  60 |     await this.page.getByRole('button', { name: /Enter Operations Dashboard/ }).click();
  61 |   }
  62 | 
  63 |   // 6 Fleet management
  64 |   async openFleet() {
  65 |     await this.page.getByText('Fleet Management', { exact: true }).first().click();
  66 |   }
  67 | 
  68 |   // 7 Add vehicle
  69 |   async addVehicle(reg, model) {
  70 |     await this.page.getByRole('button', { name: /Add vehicle/ }).click();
  71 |     await this.box(/registration number/i).fill(reg);
  72 |     await this.box(/make & model/i).fill(model);
  73 |     await this.page.getByRole('button', { name: 'Diesel' }).click();
  74 |     await this.box(/payload capacity/i).fill('1000');
  75 |     await this.box(/volumetric capacity/i).fill('10');
  76 |     await this.box(/body type/i, 'select').selectOption({ label: 'Dry Van' });
  77 |     await this.box(/OBD-II telematics unit/i).fill('OBD-IN-88914-B');
  78 |     await this.box(/initial odometer/i).fill('0');
  79 |     await this.box(/fuel calibration/i).fill('100');
  80 |     await this.page.getByRole('button', { name: /Register/ }).click();
  81 |   }
  82 | }
  83 | 
  84 | module.exports = { FleetPage };
  85 | 
  86 | 
```