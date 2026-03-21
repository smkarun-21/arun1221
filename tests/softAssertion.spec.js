// const { test, expect } = require('@playwright/test')
// test('soft assertion', async ({ page }) => {

//     await page.goto('https://www.amazon.in/');

//     // Hard Assertion
//     await expect(page).toHaveURL('https://ww.amazon.in/');
//     await expect(page).toHaveTitle('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in');
//     await expect(page.locator('//a[@id="nav-logo-sprites"]')).toBeVisible();

//     // Soft Assertion
//     await expect(page).toHaveURL('https://www.amazon.in/');
//     await expect(page).toHaveTitle('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in');
//     await expect(page.locator('//a[@id="nav-logo-sprites"]')).toBeVisible();
// });