import { test } from "@playwright/test";
test(`verify new test case 1`,async({page})=>{    //test case 1
   
    await page.goto('https://www.edsolearn.com/login');
} );  
//test.skip(`verify skip test`,async()=>{      // test case 2
 //   console.log("skip test");
//});
//test.only(`verify only test`, async()=>{      // test case 2
 //   console.log("only test");
//});

//test.fail(`verify only fail`, async()=>{      // test case 2
// console.log("only fail");
//})


test.slow(`verify only slow`, async()=>{      // test case 2
console.log("only slow");

});