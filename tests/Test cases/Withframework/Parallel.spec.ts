import { test } from "@playwright/test";
test.describe.configure({mode:"parallel"});
test(`1 verify with valid`,async({page})=>{

    console.log("1 verify with valid");
} );  

test("2 verify with invalid",async({page})=>{

    console.log("2 verify with valid");
} );  

test("3 verify with register",async({page})=>{

    console.log("3 verify with register");
} );  

test.describe(`Add to card`,()=>{
test.describe.configure({mode:'serial'});
test(" verify with register 1",async({page})=>{

    console.log("verify with register 1");
} );  

test(" verify with invalid 2",async({page})=>{

    console.log(" verify with valid 2");
} ); 

test(" verify with invalid 3",async({page})=>{

    console.log(" verify with valid 3");
} ); 
});