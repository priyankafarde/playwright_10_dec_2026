import{ Browser,chromium,BrowserContext,Page,Locator} from "@playwright/test";
async function navigation( ) {
 let browser:Browser=await chromium.launch({
    headless:false
 });


//browser context 
let context:BrowserContext = await browser.newContext();
let page:Page = await context.newPage();
await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');
page.getByText('forgot password').click();
await page.waitForTimeout(3000);
//to go back on browser 
await page.goBack();
await page.waitForTimeout(3000);
//move forward 
await page.goForward();
await page.waitForTimeout(3000);
//
await page.reload();
await page.waitForTimeout(3000);
//refresh
await page.reload();
await page.waitForTimeout(3000);
}