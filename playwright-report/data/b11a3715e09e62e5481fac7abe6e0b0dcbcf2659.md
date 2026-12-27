# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Test cases\Withframework\Scenario.spec.ts >> verify open saucedemo learn application with[object Object]
- Location: tests\Test cases\Withframework\Scenario.spec.ts:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Products')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "soft toBeVisible" getByText('Products') with timeout 5000ms
  - waiting for getByText('Products')

```

```yaml
- text: Swag Labs
- main:
  - form "Login":
    - textbox "Username": loginscenarioData.validlogin.username
    - textbox "Password": loginscenarioData.validlogin.password
    - alert:
      - button "Dismiss error"
      - text: "Epic sadface: Username and password do not match any user in this service"
    - button "Login"
  - heading "Accepted usernames are:" [level=4]
  - text: standard_user locked_out_user problem_user performance_glitch_user error_user visual_user
  - heading "Password for all users:" [level=4]
  - text: secret_sauce
```

# Test source

```ts
  1  | import { test ,expect } from "@playwright/test";
  2  | import loginscenarioData from "../scenario.json";
  3  | test(`verify open saucedemo learn application with${loginscenarioData.validlogin}`,async({page})=>{
  4  |     
  5  |     await page.goto('https://www.saucedemo.com/');
  6  |     await page.getByPlaceholder('Username').fill("loginscenarioData.validlogin.username");
  7  |     await page.getByPlaceholder('password').fill("loginscenarioData.validlogin.password");
  8  |     await page.waitForTimeout(3000);
  9  |     await page.locator('#login-button').click();
  10 |     await page.waitForTimeout(3000);
  11 |     
  12 |     
> 13 |     await expect.soft(await page.getByText('Products')).toBeVisible();
     |                                                         ^ Error: expect(locator).toBeVisible() failed
  14 | });
  15 | test(`verify open saucedemo learn application with${loginscenarioData.invalidlogin.password}`,async({page})=>{
  16 |     
  17 |     await page.goto('https://www.saucedemo.com/');
  18 |     await page.getByPlaceholder('Username').fill('loginscenarioData.invalidlogin.username');
  19 |     await page.getByPlaceholder('password').fill('loginscenarioData.invalidlogin.password');
  20 |     await page.waitForTimeout(3000);
  21 |     await page.locator('#login-button').click();
  22 |     await page.waitForTimeout(3000);
  23 |     
  24 |     
  25 |     await expect.soft(await page.getByText('Products')).toBeVisible();
  26 | });
```