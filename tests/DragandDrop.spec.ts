import { expect, test } from '@playwright/test'

test('Validate the login assert', async ({ page }) => {
    const Url: string = 'https://jqueryui.com/droppable/'
    await page.goto(Url);
    const frame=page.frameLocator('.demo-frame');
    await frame.locator("#draggable").dragTo(frame.locator('#droppable'));
    await page.waitForTimeout(3000);
})