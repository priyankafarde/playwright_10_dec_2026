import { test ,expect } from "@playwright/test";
import loginscenarioData from "../scenario.json";
test(`verify open saucedemo learn application with${loginscenarioData.validlogin}`,async({page})=>{
    
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill("loginscenarioData.validlogin.username");
    await page.getByPlaceholder('password').fill("loginscenarioData.validlogin.password");
    await page.waitForTimeout(3000);
    await page.locator('#login-button').click();
    await page.waitForTimeout(3000);
    
    
    await expect.soft(await page.getByText('Products')).toBeVisible();
});
test(`verify open saucedemo learn application with${loginscenarioData.invalidlogin.password}`,async({page})=>{
    
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('loginscenarioData.invalidlogin.username');
    await page.getByPlaceholder('password').fill('loginscenarioData.invalidlogin.password');
    await page.waitForTimeout(3000);
    await page.locator('#login-button').click();
    await page.waitForTimeout(3000);
    
    
    await expect.soft(await page.getByText('Products')).toBeVisible();
});