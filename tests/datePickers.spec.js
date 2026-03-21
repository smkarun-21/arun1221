const{test,expect}=require('@playwright/test');

test('date Pickers',async({page})=> {

    await page.goto('https://testautomationpractice.blogspot.com/');


    // await page.locator('[id="datepicker"]').fill('02/21/2026');

    //date Pickers

    const year = '2007';
    const month = 'Feb' ;
    const date = '21';

    await page.locator('[id="datepicker"]');

    while (true) {

        const currentyear = await page.locator('[class="ui-datepicker-year"]').textContent();
        const currentmonth = await page.locator('[class="ui-datepicker-month"]').textContent();

        if (currentyear == year && currentmonth == month) {
            break;
        }

        await page.locator('[title="Prev"]').click(); //prev
       // await page.locator('[title="Next"]').click(); // next

    }

    const dates = await page.$$('[class="ui-state-default ui-state-hover"]');

    // date selection using loop

    // for (dt of dates) {
    // if(await dt.textcontent()==date){
    // await dt.click();
    // break;
    // }
    // }

    // date Selection -- without loop
    //await page.locator('//a[@class="ui-state-default"][text()="21"]').click();
    await page.locator(`//a[@class="ui-state-default"][text()='${date}']`).click();
    await page.waitForTimeout(2000);


});