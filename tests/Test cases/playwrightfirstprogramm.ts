
import{ Browser,chromium,BrowserContext,Page} from "@playwright/test";
//browser
async function firstprogramm( ) {
 let browser:Browser=await chromium.launch({
    headless:false
 });


//browser context 
let context:BrowserContext = await browser.newContext();

//Page 
let page:Page = await context.newPage();


//Open applocation
await page.goto('https://www.edsolearn.com/login');

//Application Automatically close
 await page.close();
 await page.close();
 await page.close();
}
firstprogramm();
