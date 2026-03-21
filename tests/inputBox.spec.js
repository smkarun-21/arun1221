const { test, expect } = require('@playwright/test');

test('input box', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    await expect(page.locator('//input[@id="name"]')).toBeVisible();
    await expect(page.locator('//input[@id="name"]')).toBeEnabled();
    await expect(page.locator('//input[@id="name"]')).toBeEditable();
    await expect(page.locator('//input[@id="name"]')).toBeEmpty();

    await page.locator('//input[@id="name"]').fill('Arun');

    await page.waitForTimeout(2000);


})