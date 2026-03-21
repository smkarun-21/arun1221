const{test,expect}=require('@playwright/test');
test('Auto Suggest Dropdown',async({page})=>{

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await page.locator('input#autocomplete').fill('ra');

    await page.waitForSelector('//li[@class="ui-menu-item"]/div');

    const countryoptions = await page.$$('//li[@class="ui-menu-item"]/div');

    for (let option of countryoptions) {
        const value = await option.textContent();
        console.log(value);
        if (value.includes('Australia')) {
            await option.click();
            break;
        }
    }
    await page.waitForTimeout(2000);

}); 