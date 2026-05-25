import{test} from '@playwright/test'

test('Validate the Keyboard Actions',async({page})=>{

    const UrlHrm='https://ctcorphyd.com/SureshIT/login.php'
    const User='sureshit'
    const Passwrd='sureshit'

    await page.goto(UrlHrm);
    await page.locator("//input[@name='txtUserName']").click();
    await page.keyboard.type(User)

    await page.locator("//input[@name='txtPassword']").click();
    await page.keyboard.type(Passwrd);

    await page.locator("//input[@name='Submit']")
    await page.keyboard.press("Enter")
    await page.waitForTimeout(3000)
});