import { test } from "@playwright/test";
test.afterEach(async({page},testInfo) => {

    console.log("After Each");
    console.log("testInfo.Title");
    console.log("testInfo.status");
    console.log("testInfo.duration");
});
test.beforeEach(async () => {

    console.log("beforeEach");
});
test(`verify test 1`,async ({page})=>{

    console.log("Testcase 1");

});