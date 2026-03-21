const{test,expect} = require('@playwright/test');

test('page screenshot',async({page}) =>{

 await page.goto('https://www.amazon.in/')
 await page.waitForTimeout(4000);
 await page.screenshot({path : 'tests/screenshot/' + Date.now() + 'Homepage.png'});

});


test('Fullpage screenshot',async({page}) =>{

 await page.goto('https://www.amazon.in/')
 await page.waitForTimeout(4000);
 await page.screenshot({path : 'tests/screenshot/' + Date.now() + 'fullpage.png', fullPage : true });

});

test.only('Elementscreenshot',async({page}) => {
    
    await page.goto('https://www.amazon.in/');
    await page.waitForTimeout(2000);
    await page.locator('//div[@class="a-section a-spacing-none _Zmx1a_fluidImageContainer_2SOMr"]//img[@alt="Apple| Starting ₹50,249*"]')
         .screenshot({path : 'tests/screenshot/' + Date.now() + 'Elementscreenshot.png' });

});