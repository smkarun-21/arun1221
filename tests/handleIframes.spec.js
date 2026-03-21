const { test, expect } = require('@playwright/test');
test('handle I frames ', async ({ page }) => {

    await page.goto('https://ui.vision/demo/webtest/frames/');

    const frame3 = await page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' });
    frame3.locator('[name="mytext3"]').fill('welcome you!!');

    // Inner or nested or child frame

    const childFrame = await frame3.childFrames();
    await childFrame[0].locator('//div[@id="i9"]').check();
    await expect(childFrame[0].locator('//div[@id="i9"]')).toBeChecked();
    await page.waitForTimeout(2000);

    const childFrame1 = await frame3.childFrames();
    await childFrame1[0].locator('//div[@id="i24"]').check();
    await expect(childFrame1[0].locator('//div[@id="i24"]')).toBeChecked();
    await page.waitForTimeout(2000);

    const childframe2 = await frame3.childFrames();
    await childframe2[0].locator('//span[text()="Choose"]').click();
    await childframe2[0].locator('(//div[@data-value="Yes"])[2]').click();
    await page.waitForTimeout(2000);

    const childframe3 = await frame3.childFrames();
    await childframe3[0].locator('//span[text()="Next"]').click();

    const childframe4 = await frame3.childFrames();
    await childframe4[0].locator('//input[@jsname="YPqjbf"]').fill('Thank you...!!');
    await page.waitForTimeout(2000);

    const childframe5 = await frame3.childFrames();
    await childframe5[0].locator('//div[@class="Pc9Gce Wic03c"]//textarea').fill('completed');
    await page.waitForTimeout(3000);

    const childframe6 = await frame3.childFrames();
    await childframe6[0].locator('//span[text()="Submit"]').click();

});
