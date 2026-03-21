// const{test,except}=require('@playwright/test');
// test('locating Multiple Elements',async({page})=>{
//     await page.goto('https://www.demoblaze.com/');

//     const links=await page.$$('//a');

//     for(const link of links) {

//     const linktext = await link.textContent();
//     console.log(linktext);
//     }
// });


//wait for selectors

const{test,expect}=require('@playwright/test');
test('locating Multiple Elements',async({page})=>{
     await page.goto('https://www.demoblaze.com/');

     await page.waitForSelector('//div[@id="tbodyid"]//div//div//h4//a');
     const products = await page.$$('//div[@id="tbodyid"]//div//div//h4//a');

     for (const product of products) {
        const productname =await product.textContent();
        console.log(productname)
     };


});

// const{test,expect}=require('@playwright/test');
// test('locating Multiple Elements',async({page})=>{
//      await page.goto('https://www.demoblaze.com/');

//      await page.waitForSelector('//div[@id="tbodyid"]//div//div//h5');
//      const prices = await page.$$('//div[@id="tbodyid"]//div//div//h5');

//      for (const price of prices) {
//         const productprice = await price.textContent();
//         console.log(productprice);
//      };

// });


// const { test, expect } = require('@playwright/test');
// test('multiple elements', async ({ page }) => {
//     await page.goto('https://www.demoblaze.com/');

//     await page.waitForSelector('//div[@id="tbodyid"]/div/div/div/p');
//     const paras = await page.$$('//div[@id="tbodyid"]/div/div/div/p');

//     for (const para of paras) {
//         const paralist = await para.textContent();
//         console.log(paralist);
//     };
//     await page.waitForTimeout(2000);

// });


// const{test,expect}=require('@playwright/test');
// test('multiple elements',async({page}) => {
//     await page.goto('https://www.demoblaze.com/');


//     await page.waitForSelector('//div[@class="col-lg-3"]/div/a');
//     const lists = await page.$$('//div[@class="col-lg-3"]/div/a');

//     for (const list of lists) {
//         const listitems = await list.textContent();
//         console.log(listitems);
//     };
//     await page.waitForTimeout(2000);

// });



// const{test,expect}=require('@playwright/test');
// test ('locating multiple elements',async({page})=> {
//     await page.goto('https://www.facebook.com/');

//      const links=await page.$$('//a');

//      for(const link of links) {
//         const linktext = await link.textContent();
//         console.log(linktext);
//      }

// });









