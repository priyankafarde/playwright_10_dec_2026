import { test ,expect } from "@playwright/test";

test(`verify open saucedemo learn application`,async({page})=>{
    
    await page.goto('https://www.saucedemo.com/');
    await expect(await page.getByPlaceholder('Username')).toBeVisible();
    await page.getByPlaceholder('Username').fill('standard_user');
    await expect.soft(await page.getByPlaceholder('hrjdjd')).toBeVisible();
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.waitForTimeout(3000);
    await page.locator('#login-button').click();
    await page.waitForTimeout(3000);
    await expect(await page.getByText('Products')).toBeVisible();
} ); 