import{test} from '@playwright/test'

test('Validate the MouseHover',async({page})=>{

    const UrlHrm='https://ctcorphyd.com/SureshIT/login.php'
    const User='sureshit'
    const Passwrd='sureshit'

    await page.goto(UrlHrm);
    await page.locator("//input[@name='txtUserName']").fill(User);
    await page.locator("//input[@name='txtPassword']").fill(Passwrd);
    await page.locator("//input[@name='Submit']").click();
    await page.waitForTimeout(3000)
    
    // perfoming MouseHover
    await page.getByText("PIM").hover();
    await page.waitForTimeout(3000)
    console.log("Mouse moved to PIM")
    await page.getByText("Add Employee").click();
    console.log("User clicked in Add Employee");
    await page.waitForTimeout(3000);
    await page.getByText("Logout").click();
})