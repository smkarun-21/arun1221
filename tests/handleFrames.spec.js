const{test,expect}=require('@playwright/test');
test('handle frame',async({page})=> {

    await page.goto('https://ui.vision/demo/webtest/frames/');

    // total Frames

    const allFrame = await page.frames();
    console.log("number of frames:",allFrame.length);

    //approach 1: using name or url..

    // const frameName = await page.frame("frameName"); // if frame name is present,we can use this method
    const frame1 = await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'});
    await frame1.locator('[name="mytext1"]').fill('Hello All..');

    //Approach 2: using frame locator

    // const inputbox= await page.frameLocator('frame[src="frame_1.html"]').locator('[name="mytext1"]');
    // inputbox.fill("Good Morning");

    await page.waitForTimeout(2000);


});