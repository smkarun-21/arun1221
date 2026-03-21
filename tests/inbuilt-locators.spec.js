// locators in -in built

//  page.getByAltText() -> to locate element, usually image, by its text alternative.
//  page.getByPlaceholder() -> to locate input by placeholder.
//  page.getByRole() -> to locate by explicit and implict accessibility attribute.
//  page.getByText() -> to locate by text content.
//  page.getByLabel() -> to locate a form control by associated labels text.
//  page.getByTitle() -> to locate an element by its title attribute.
//  page.getByTestId() -> to locate an element based on its data-tested attributes.


const{test,expect}=require('@playwright/test');
test('inbuilt - locators',async({page}) =>{

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

    const logo = await page.getByAltText('company-branding');
    await expect(logo).toBeVisible();

    await page.getByPlaceholder('Username').fill('Admin');
    await page.getByPlaceholder('Password').fill('admin123');

    await page.getByRole("button",{type: "submit" }).click();

    const name = await page.locator('//p[@class="oxd-userdropdown-name"]').textContent();
    await expect(await page.getByText(name)).toBeVisible();

    await page.waitForTimeout(2000);

    await page.getByLabel("Employee Full Name");

});
