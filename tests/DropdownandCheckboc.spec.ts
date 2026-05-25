import { test, expect } from '@playwright/test'
test('Validate the Dropdown ', async ({ page }) => {
    const UrlHrm = 'https://ctcorphyd.com/SureshIT/login.php'
    const User = 'sureshit'
    const Passwrd = 'sureshit'

    await page.goto(UrlHrm);
    await page.locator("//input[@name='txtUserName']").fill(User);
    await page.locator("//input[@name='txtPassword']").fill(Passwrd);
    await page.locator("//input[@name='Submit']").click();

    // Performing IFrame 
    //    const frame= page.frameLocator("//iframe[@id='rightMenu']");
    const frame = page.frameLocator('#rightMenu');

    //  SelectOption form dropdown
    await frame.locator("//select[@name='loc_code']").selectOption("Emp. ID") //visible text
    await frame.locator("//input[@name='loc_name']").fill('6282')
    await page.waitForTimeout(3000);
    const searchBtn = frame.locator('[value="Search"]');
    await expect(searchBtn).toBeVisible();
    await searchBtn.click();
    //await page.waitForTimeout(3000);

    // Checkbox
    //await frame.locator('input[name="chkLocID[]"]').check()
    await expect(frame.locator('[name="chkLocID[]"]')).toHaveCount(1);
    await frame.locator('[name="chkLocID[]"]').check();
    await page.getByText("Logout").click();

})