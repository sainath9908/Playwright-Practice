import { test } from "@playwright/test"

test('Validate the Window Handle', async ({ browser }) => {
    const context = await browser.newContext();
    const tab1 = await context.newPage();
    await tab1.goto('c:\\Users\\user\\Downloads\\multiplewindows.html');

    //Clicks on Tab2
    const [tab2] = await Promise.all([
        context.waitForEvent("page"),
        tab1.locator("//button[@id='btn2']").click()
    ]);
    await tab2.waitForLoadState();
    await tab2.waitForTimeout(3000);

    const [tab3] = await Promise.all([
        context.waitForEvent('page'),
        tab1.locator("//button[@id='btn3']").click()
    ]);
    await tab3.waitForLoadState();
    await tab3.waitForTimeout(3000);
    console.log("3rd tab opened");
    //navigate to 1st page from 3rd page
    await tab1.bringToFront();
    await tab1.waitForTimeout(3000);
    console.log("Navigated to 1st tab");
    //navigate to 2nd page from 1st page
    await tab2.bringToFront();
    await tab2.waitForTimeout(3000);
    console.log("Navigated to 2nd tab");
})