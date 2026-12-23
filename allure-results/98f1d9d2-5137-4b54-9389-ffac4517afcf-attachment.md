# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: fleet.spec.js >> Fleet Management full flow
- Location: tests\fleet.spec.js:35:1

# Error details

```
Error: 13 Negative add vehicle - special characters in model

expect(locator).toHaveCount(expected) failed

Locator:  getByText('Add new fleet vehicle')
Expected: 1
Received: 0
Timeout:  5000ms

Call log:
  - 13 Negative add vehicle - special characters in model getByText('Add new fleet vehicle') with timeout 5000ms
  - waiting for getByText('Add new fleet vehicle')
    13 × locator resolved to 0 elements
       - unexpected value "0"

```

```
Error: 13 Negative add vehicle - numbers only in model

expect(locator).toHaveCount(expected) failed

Locator:  getByText('Add new fleet vehicle')
Expected: 1
Received: 0
Timeout:  5000ms

Call log:
  - 13 Negative add vehicle - numbers only in model getByText('Add new fleet vehicle') with timeout 5000ms
  - waiting for getByText('Add new fleet vehicle')
    13 × locator resolved to 0 elements
       - unexpected value "0"

```

```
Error: 14 Optional field - empty payload capacity

expect(locator).toHaveCount(expected) failed

Locator:  getByText('Add new fleet vehicle')
Expected: 0
Received: 1
Timeout:  5000ms

Call log:
  - 14 Optional field - empty payload capacity getByText('Add new fleet vehicle') with timeout 5000ms
  - waiting for getByText('Add new fleet vehicle')
    13 × locator resolved to 1 element
       - unexpected value "1"

```

```
Error: 14 Optional field - empty volumetric capacity

expect(locator).toHaveCount(expected) failed

Locator:  getByText('Add new fleet vehicle')
Expected: 0
Received: 1
Timeout:  5000ms

Call log:
  - 14 Optional field - empty volumetric capacity getByText('Add new fleet vehicle') with timeout 5000ms
  - waiting for getByText('Add new fleet vehicle')
    14 × locator resolved to 1 element
       - unexpected value "1"

```

```
Error: home terminal node is not working

expect(locator).toHaveValue(expected) failed

Locator: getByText(/home terminal node/i).first().locator('xpath=following::select[1]')
Expected pattern: /.+/
Received string:  ""
Timeout: 5000ms

Call log:
  - home terminal node is not working getByText(/home terminal node/i).first().locator('xpath=following::select[1]') with timeout 5000ms
  - waiting for getByText(/home terminal node/i).first().locator('xpath=following::select[1]')
    13 × locator resolved to <select disabled name="homeTerminal" class="h-9 w-full rounded-lg border border-border bg-background px-3 text-xs text-foreground focus:border-primary focus:outline-none">…</select>
       - unexpected value ""

```

```yaml
- combobox [disabled]:
  - option "Bhiwandi central hub (BH-001)"
```

# Test source

```ts
  85  |       await fleet.scrollAndClick(fleet.rolesButton);
  86  |       await expect(page).toHaveURL(/rbac/, slow);
  87  |     });
  88  |   }
  89  | 
  90  |   await test.step('7 Roles and permission', async () => {
  91  |     await fleet.scrollAndClick(fleet.confirmButton);
  92  |     await expect(fleet.completeTitle).toHaveText('Organization Onboarding Complete', slow);
  93  |   });
  94  | 
  95  |   await test.step('8 Enter dashboard', async () => {
  96  |     await fleet.scrollAndClick(fleet.dashboardButton);
  97  |     await expect(page).toHaveURL(/\/app/, slow);
  98  |   });
  99  | 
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
  146 |     const pattern = /[A-Z]{2}[- ]?\d{1,2}[- ]?[A-Z]{1,3}[- ]?\d{4}/;
  147 |     const plate = page.getByText(pattern).first();
  148 |     const seen = await plate.waitFor({ timeout: 10000 }).then(() => true, () => false);
  149 |     expect.soft(seen, 'no registration number found in list').toBe(true);
  150 |     if (!seen) return; // skip filter checks, continue the test
  151 | 
  152 |     const reg = (await plate.innerText()).match(pattern)[0];
  153 |     const found = page.getByText(reg);
  154 | 
  155 |     await fleet.filterBox.fill(reg);
  156 |     await expect.soft(found, 'filter by registration').toHaveCount(1);
  157 |     await fleet.filterBox.fill(reg.toLowerCase());
  158 |     await expect.soft(found, 'filter with small letters').toHaveCount(1);
  159 |     await fleet.filterBox.fill('XX-00-XX-0000');
  160 |     await expect.soft(rows, 'wrong number should show nothing').toHaveCount(0);
  161 |     await fleet.filterBox.fill('');
  162 |   });
  163 | 
  164 |   // fill the popup, register, then close it if it is still open
  165 |   const tryVehicle = async (title, change, shouldSave) => {
  166 |     await test.step(title, async () => {
  167 |       await fleet.fillVehicle({ ...vehicle(), ...change });
  168 |       await fleet.register();
  169 |       await page.waitForTimeout(3000);
  170 |       await expect.soft(fleet.popupTitle, title).toHaveCount(shouldSave ? 0 : 1);
  171 |       if (await fleet.popupTitle.isVisible()) await fleet.cancelButton.click();
  172 |     });
  173 |   };
  174 | 
  175 |   for (const [name, change] of negativeVehicle) {
  176 |     await tryVehicle('13 Negative add vehicle - ' + name, change, false);
  177 |   }
  178 |   for (const [name, change] of optionalFields) {
  179 |     await tryVehicle('14 Optional field - ' + name, change, true);
  180 |   }
  181 | 
  182 |   const data = vehicle();
  183 |   await test.step('15 Positive - add vehicle', async () => {
  184 |     await fleet.fillVehicle(data);
> 185 |     await expect.soft(fleet.homeTerminal, 'home terminal node is not working').toHaveValue(/.+/);
      |                                                                                ^ Error: home terminal node is not working
  186 |     const corridor = page.locator('select').filter({ hasText: 'Add corridor' });
  187 |     if ((await corridor.locator('option').count()) > 1) await corridor.selectOption({ index: 1 });
  188 |     await fleet.register();
  189 |     await expect.soft(fleet.popupTitle, 'vehicle not saved').toHaveCount(0);
  190 |     if (await fleet.popupTitle.isVisible()) await fleet.cancelButton.click();
  191 |     await fleet.filterBox.fill(data.reg);
  192 |     await expect.soft(page.getByText(data.reg, { exact: true })).toHaveCount(1);
  193 |     await fleet.filterBox.fill('');
  194 |   });
  195 | 
  196 |   await tryVehicle('16 Negative add vehicle - same registration again', { reg: data.reg }, false);
  197 | 
  198 |   await test.step('17 Negative - cancel should not save', async () => {
  199 |     const cancelled = { ...vehicle(), reg: 'TN-12-CC-' + String(Date.now()).slice(-4) };
  200 |     await fleet.fillVehicle(cancelled);
  201 |     await fleet.cancelButton.click();
  202 |     await expect.soft(fleet.popupTitle).toHaveCount(0);
  203 |     await fleet.filterBox.fill(cancelled.reg);
  204 |     await expect.soft(page.getByText(cancelled.reg, { exact: true })).toHaveCount(0);
  205 |     await fleet.filterBox.fill('');
  206 |   });
  207 | 
  208 |   await test.step('18 Export CSV', async () => {
  209 |     const waiting = page.waitForEvent('download', { timeout: 10000 }).catch(() => null);
  210 |     await page.getByRole('button', { name: /Export CSV/ }).click();
  211 |     await expect.soft(page.getByText(/no vehicles? to export/i), 'says no vehicle to export').toHaveCount(0);
  212 |     expect.soft(await waiting, 'export CSV is not working').not.toBeNull();
  213 |   });
  214 | });
```