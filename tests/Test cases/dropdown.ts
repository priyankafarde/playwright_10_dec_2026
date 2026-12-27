import{ Browser,chromium,BrowserContext,Page,Locator} from "@playwright/test";
async function dropdown( ) {
 let browser:Browser=await chromium.launch({
    headless:false
 });


//browser context 
let context:BrowserContext = await browser.newContext();
let page:Page = await context.newPage();
await page.goto('https://mail.rediff.com/cgi-bin/login.cgi');

const option=await page.locator('#dropdown-class-example').allTextContents();
console.log(option);
}
dropdown();