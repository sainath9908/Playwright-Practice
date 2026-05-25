import { expect, test } from '@playwright/test'

test('Validate the login assert', async ({ page }) => {
    const Url: string = 'https://ctcorphyd.com/SureshIT/login.php'
    let Username='sureshit';
    let Password='sureshit'
    await page.goto(Url)
    await expect(page).toHaveURL(Url)
    await page.locator("//input[@name='txtUserName']").fill(Username);
    await page.locator("//input[@name='txtPassword']").fill(Password)
    await page.locator("//input[@name='Submit']").click();
    await page.waitForTimeout(3000);
    const Lgnbtn = page.getByText('Logout');
    await expect(Lgnbtn).toBeVisible();
    await Lgnbtn.click();



    // await expect(page) .toHaveTitle('/admin_home.php')
}
);