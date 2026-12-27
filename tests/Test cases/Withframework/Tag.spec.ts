import { test } from "@playwright/test";
test.describe(`login test`,{tag:'@smoke'},()=>{
    


test(`verify open amazon learn application `,async({page})=>{

    await page.goto('verify open amazon learn application');
} );  

test(`verify open myntra learn application`,async({page})=>{

    await page.goto('verify open myntra learn application');
} );  

test(`verify open edso learn application`,async({page})=>{

    await page.goto('verify open edso learn application');
} );  
})