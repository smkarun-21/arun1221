const{test,expect}= require ('@playwright/test');
test('Locators',async({page})=>{ 
    await page.goto('https://www.demoblaze.com/');
    await expect (page).toHaveURL('https://www.demoblaze.com/');

//Log in
await page.waitForTimeout(1000);
await page.locator('//a[@id="login2"]').click();
//await page.click('//a[@id="login2"]');

//fill username
await page.waitForTimeout(1000);
await page.locator('#loginusername').fill('pavanol');
//await page.fill('#loginusername','pavanol');

//fill password
await page.waitForTimeout(1000);
await page.locator('[id="loginpassword"]').fill('test@123');
//await page.fill('[id="loginpassword"]','test@123');

//click on log in
await page.waitForTimeout(1000);
await page.locator('//button[text()="Log in"]').click();
//await page.click('//button[text()="Log in"]');

//log out
const logout=await page.locator('//a[text()="Log out"]');
await expect (logout) .toBeVisible()
//await page.waitForTimeout(1000);

});













