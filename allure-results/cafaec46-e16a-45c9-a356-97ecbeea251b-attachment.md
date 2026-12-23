# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> Fleet page UI >> Negative - details panel is hidden until a vehicle is selected @negative @ui
- Location: tests\fleet.spec.js:70:3

# Error details

```
Test timeout of 60000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for locator('a, button').filter({ hasText: 'Fleet Management' }).first()

```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: /auth/login
      - generic [ref=e19]:
        - paragraph [ref=e20]: Signed in ad TestingTeam
        - button "Signed out" [ref=e21] [cursor=pointer]
  - generic [ref=e22]:
    - region "Notifications Alt+T"
    - generic [ref=e23]:
      - heading "Select operational hub" [level=1] [ref=e24]
      - paragraph [ref=e25]: RouteIQ Demo Organization • Choose your primary dispatch hub
    - generic [ref=e26]:
      - generic [ref=e27] [cursor=pointer]:
        - radio [checked] [ref=e29]
        - generic [ref=e30]:
          - generic [ref=e31]:
            - generic [ref=e32]: Bhiwandi central hub
            - generic [ref=e33]: PRIMARY
          - paragraph [ref=e34]: Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai, Chennai, Tamil Nadu, 600119
          - paragraph [ref=e35]: "Hub code: BH-001"
        - generic "Active status" [ref=e36]
      - generic [ref=e37] [cursor=pointer]:
        - radio [ref=e39]
        - generic [ref=e40]:
          - generic [ref=e41]: Pallavaram
          - paragraph [ref=e43]: Vazhuthalambedu, Chennai Metropolitan Area, Tamil Nadu, 600069
          - paragraph [ref=e44]: "Hub code: PALL-001"
        - generic "Active status" [ref=e45]
    - button "Launch Operations Dashboard" [ref=e46] [cursor=pointer]
  - generic [ref=e50]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e51] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e52] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  1   | const { LoginPage } = require('./LoginPage');
  2   | 
  3   | const ORG = 'MAH-LOGIX';
  4   | const EMAIL = 'testingteamkiaq@gmail.com';
  5   | const PASS = 'Testing@123456';
  6   | 
  7   | const random = (n) => String(Math.floor(Math.random() * 10 ** n)).padStart(n, '0');
  8   | const newReg = () => `TN-${random(2)}-ZZ-${random(4)}`;
  9   | 
  10  | // first input or select after a label (capital or small letters)
  11  | const after = (page, label, tag) =>
  12  |   page.locator(
  13  |     `xpath=//*[contains(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'${label}')]/following::${tag}[1]`
  14  |   );
  15  | 
  16  | class FleetPage {
  17  |   constructor(page) {
  18  |     this.page = page;
  19  |     this.loginPage = new LoginPage(page);
  20  | 
  21  |     const text = (t) => page.getByText(t, { exact: true }).first();
  22  |     const button = (name) => page.getByRole('button', { name });
  23  |     const dropdown = (t) => page.locator('select').filter({ has: page.locator('option', { hasText: t }) });
  24  | 
  25  |     // menu and hub
  26  |     this.fleetMenu = page.locator('a, button').filter({ hasText: 'Fleet Management' }).first();
  27  |     this.hubButton = page.locator('button').filter({ hasText: /central hub|pallavaram/i }).first();
  28  |     this.hubTitle = text('Select Operating Distribution Center');
  29  |     this.hubBhiwandi = text('Bhiwandi Central Hub');
  30  |     this.hubPallavaram = text('Pallavaram');
  31  |     this.hubClose = button('Close');
  32  |     this.globalSearch = page.getByPlaceholder(/Search Vehicles, drivers/i);
  33  | 
  34  |     // fleet list
  35  |     this.heading = text('Fleet');
  36  |     this.countText = page.getByText(/\d+\s+vehicles/).first();
  37  |     this.exportCsv = button(/Export CSV/);
  38  |     this.addVehicle = button(/Add vehicle/);
  39  |     this.filter = page.getByPlaceholder(/Filter vehicle/);
  40  |     this.zone = dropdown(/Hub Zones/);
  41  |     this.powertrain = dropdown(/Powertrains/);
  42  |     this.showing = page.getByText(/Showing/).first();
  43  |     this.rowsPerPage = after(page, 'rows per page', 'select');
  44  |     this.editButtons = page.locator("[title*='Edit'], [aria-label*='Edit']");
  45  |     this.checkboxes = page.getByRole('checkbox');
  46  | 
  47  |     // details panel
  48  |     this.tabDetails = text('Details');
  49  |     this.tabAssignments = page.getByText(/^Assignments/).first();
  50  |     this.tabMaintenance = text('Maintenance');
  51  |     this.odometer = text('Odometer');
  52  |     this.assignedDriver = text('Assigned Driver');
  53  |     this.payloadUtilization = page.getByText(/Payload & Utilization/i);
  54  |     this.viewAll = text('View All');
  55  |     this.viewTelematics = page.getByText(/View Telematics/);
  56  |     this.assignDispatch = page.getByText(/Assign Dispatch/);
  57  | 
  58  |     // add and edit popup
  59  |     this.addTitle = text('Add new fleet vehicle');
  60  |     this.editTitle = text('Edit fleet vehicle');
  61  |     this.regNumber = after(page, 'registration number', 'input');
  62  |     this.model = after(page, 'make & model', 'input');
  63  |     this.payload = after(page, 'payload capacity', 'input');
  64  |     this.volume = after(page, 'volumetric capacity', 'input');
  65  |     this.bodyType = after(page, 'body type', 'select');
  66  |     this.obd = after(page, 'obd-ii telematics unit', 'input');
  67  |     this.odometerInput = after(page, 'initial odometer reading', 'input');
  68  |     this.soc = after(page, 'fuel calibration', 'input');
  69  |     this.homeTerminal = after(page, 'home terminal node', 'select');
  70  |     this.driver = after(page, 'assigned primary driver', 'select');
  71  |     this.corridor = page.locator("xpath=//select[option[contains(.,'Add corridor')]]");
  72  |     this.register = button(/Register/);
  73  |     this.saveChanges = button(/Save changes/);
  74  |     this.cancel = button('Cancel');
  75  |   }
  76  | 
  77  |   // logout, login, open Fleet Management
  78  |   async open() {
  79  |     await this.loginPage.openAndLogout();
  80  |     await this.loginPage.login(ORG, EMAIL, PASS);
> 81  |     await this.fleetMenu.click();
      |                          ^ Error: locator.click: Test timeout of 60000ms exceeded.
  82  |     await this.addVehicle.waitFor();
  83  |   }
  84  | 
  85  |   // ---------- list ----------
  86  |   tab(name) {
  87  |     return this.page.getByText(new RegExp(`^${name}\\s*\\d+$`)).first();
  88  |   }
  89  | 
  90  |   async tabCount(name) {
  91  |     return Number((await this.tab(name).textContent()).match(/(\d+)\s*$/)[1]);
  92  |   }
  93  | 
  94  |   async vehicleCount() {
  95  |     return Number((await this.countText.textContent()).match(/(\d+)\s+vehicles/)[1]);
  96  |   }
  97  | 
  98  |   // the number after "of" in "Showing 1-25 of 66"
  99  |   async shownTotal() {
  100 |     if ((await this.showing.count()) === 0) return 0;
  101 |     const match = (await this.showing.textContent()).match(/of\s+(\d+)/);
  102 |     return match ? Number(match[1]) : 0;
  103 |   }
  104 | 
  105 |   rowCount() {
  106 |     return this.editButtons.count();
  107 |   }
  108 | 
  109 |   async selectByText(select, regex) {
  110 |     const options = await select.locator('option').allTextContents();
  111 |     await select.selectOption({ label: options.find((o) => regex.test(o)) });
  112 |   }
  113 | 
  114 |   async showAllRows() {
  115 |     if ((await this.rowsPerPage.count()) === 0) return;
  116 |     const total = await this.rowsPerPage.locator('option').count();
  117 |     await this.rowsPerPage.selectOption({ index: total - 1 });
  118 |     await this.page.waitForTimeout(1000);
  119 |   }
  120 | 
  121 |   row(reg) {
  122 |     return this.page.locator(
  123 |       `xpath=(//*[not(*)][contains(normalize-space(.),'${reg}')])[1]/ancestor::*[.//*[contains(@title,'Delete') or contains(@aria-label,'Delete')]][1]`
  124 |     );
  125 |   }
  126 | 
  127 |   editIcon(reg) {
  128 |     return this.row(reg).locator("[title*='Edit'], [aria-label*='Edit']");
  129 |   }
  130 | 
  131 |   deleteIcon(reg) {
  132 |     return this.row(reg).locator("[title*='Delete'], [aria-label*='Delete']");
  133 |   }
  134 | 
  135 |   // ---------- hub ----------
  136 |   async openHubList() {
  137 |     await this.hubButton.click();
  138 |     await this.hubTitle.waitFor();
  139 |   }
  140 | 
  141 |   // ---------- add and edit ----------
  142 |   async openAddForm() {
  143 |     await this.addVehicle.click();
  144 |     await this.addTitle.waitFor();
  145 |   }
  146 | 
  147 |   async fillForm(d) {
  148 |     await this.regNumber.fill(d.reg);
  149 |     await this.model.fill(d.model);
  150 |     await this.page.getByRole('button', { name: d.fuel, exact: true }).click();
  151 |     await this.payload.fill(d.payload);
  152 |     await this.volume.fill(d.volume);
  153 |     await this.bodyType.selectOption({ label: d.body });
  154 |     await this.obd.fill(d.obd);
  155 |     await this.odometerInput.fill(d.odometer);
  156 |     await this.soc.fill(d.soc);
  157 |     await this.driver.selectOption({ label: d.driver });
  158 |     await this.corridor.selectOption({ label: d.corridor });
  159 |   }
  160 | 
  161 |   // true if the popup closes within 8 seconds
  162 |   async isClosed(title) {
  163 |     try {
  164 |       await title.waitFor({ state: 'hidden', timeout: 8000 });
  165 |       return true;
  166 |     } catch (error) {
  167 |       if (error.name !== 'TimeoutError') throw error;
  168 |       return false;
  169 |     }
  170 |   }
  171 | 
  172 |   async createVehicle(d) {
  173 |     const data = { ...d, reg: d.reg === 'AUTO' ? newReg() : d.reg };
  174 |     await this.openAddForm();
  175 |     await this.fillForm(data);
  176 |     await this.register.click();
  177 |     return { reg: data.reg, closed: await this.isClosed(this.addTitle) };
  178 |   }
  179 | 
  180 |   // ---------- delete ----------
  181 |   async deleteVehicle(reg) {
```