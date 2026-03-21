// expect(page).toHaveUrl()                    ->  page has URL
// expect(page).toHaveTitle()                  ->  page has Title
// expect(locator).toBeVisible()               ->  Element is visible
// expect(locator).toBeEnabled()               ->  Control is Enabled
// expect(locator).toBeChecked()               ->  radio & check box is checked
// expect(locator).toHaveText()                ->  Element has text
// expect(locator).toContainText()             ->  Element contain text
// expect(locator).toHaveValue(value)          ->  Input has a value
// expect(locator).toHavecount()               ->  lis of element has given Length


// const { test, expect } = require('@playwright/test');
// test('assertion', async ({ page }) => {

//     await page.goto('https://demo.nopcommerce.com/register');

//     //expect(page).toHaveUrl()

//     await expect(page).toHaveURL('https://demo.nopcommerce.com/register');

//     // expect(page).toHaveTitle()     

//     await expect(page).toHaveTitle('nopCommerce demo store. Register');

//     // expect(locator).toBeVisible()   

//     const logo = await page.locator('.header-logo');
//     await expect(logo).toBeVisible();

//     // expect(locator).toBeEnabled() 

//     const textBox = await page.locator('//input[@id="small-searchterms"]');
//     await expect(textBox).toBeEnabled();

//     // expect(locator).toBeChecked()  
//     // radio buuton

//     const radiobtn = await page.locator('//input[@id="gender-female"]');
//     await radiobtn.check();
//     await page.waitForTimeout(2000);
//     await expect(radiobtn).toBeChecked();

//     // check box

//     await page.waitForTimeout(2000);
//     const checkbox = await page.locator('//input[@id="NewsLetterSubscriptions_0__IsActive"]');
//     await checkbox.uncheck();
//     await expect(checkbox).not.toBeChecked();

//     // expect(locator).toHaveText() 

//     await expect(await page.locator('.page-title h1')).toHaveText('Register');

//     // expect(locator).toContainText()

//     await expect(await page.locator('.page-title h1')).toContainText('Regi');

//     // expect(locator).toHaveValue(value)

//     const nameinput = await page.locator('//input[@id="FirstName"]');
//     await nameinput.fill('Arun');
//     await page.waitForTimeout(3000);
//     await expect(nameinput).toHaveValue('Arun');

//     // expect(locator).toHavecount()

//     const options = await page.locator('//select[@id="customerCurrency"] //option');
//     await expect(options).toHaveCount(2);

//     await page.waitForTimeout(2000);


// });