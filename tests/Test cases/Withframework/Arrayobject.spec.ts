import { test ,expect } from "@playwright/test";
const loginData=[
{
    username:"standard_user",
    password:"secret_sauce",
    result:"success"
},
{
    username:"standard_user",
    password:"test"
   
},
{
    username:"test",
    password:"secret_sauce"
   
},

{
    username:"test",
    password:"test"
   
},

]
for (const data of loginData){

    test(`verify open saucedemo learn application with${data.username},${data.password}`,async({page})=>{
    
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('data.username');
    await page.getByPlaceholder('Password').fill('data.Password');
    await page.waitForTimeout(3000);
    await page.locator('#login-button').click();
    await page.waitForTimeout(3000);
    if (data.result=='success'){
    
    await expect.soft(await page.getByText('Products')).toBeVisible();
}else{

    await expect (await page.locator("//h3[@data-test='error']")).toBeVisible();
}
    });
}