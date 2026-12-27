import { test ,expect } from "@playwright/test";
import  loginData  from "../../test-data/Logindata.json";
for (const data of loginData){

    test(`verify open saucedemo learn application with${data.username},${data.password}`,async({page})=>
    {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('data.username').fill('standard_user');
    await page.getByPlaceholder('data.password').fill('secret_sauce');
    await page.waitForTimeout(3000);
    await page.locator('#login-button').click();
    await page.waitForTimeout(3000);
    if (data.result=='success'){
    
    await expect.soft(await page.getByText('Products')).toBeVisible();
}else{

    await expect(await page.locator("//h3[@data-test='error']")).toBeVisible();
}
    });

}