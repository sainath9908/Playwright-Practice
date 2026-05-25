import{test} from "@playwright/test"

test('Validate the Iframe ',async({page})=>{
    const UrlHrm='https://ctcorphyd.com/SureshIT/login.php'
    const User='sureshit'
    const Passwrd='sureshit'

    await page.goto(UrlHrm);
    await page.locator("//input[@name='txtUserName']").fill(User);
    await page.locator("//input[@name='txtPassword']").fill(Passwrd);
    await page.locator("//input[@name='Submit']").click();

    // Performing IFrame 
//    const frame= page.frameLocator("//iframe[@id='rightMenu']");
   const frame = page.frameLocator('#rightMenu');
//    await frame.locator("//input[@value='Add']").click();
   await frame.getByRole('button', { name: 'Add' }).click();
   await frame.locator("//input[@name='txtEmpLastName']").fill("Sainath");
   await frame.locator("//input[@name='txtEmpFirstName']").fill('Boya') 
   await page.waitForTimeout(3000);
   
//    await frame.locator("//input[@value='Save']").click();
 await frame.getByRole('button', { name: 'Save' });
   await page.waitForTimeout(3000);
})