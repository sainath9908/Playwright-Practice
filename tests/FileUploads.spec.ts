import{test} from '@playwright/test'

test('Validating File Upload in the Application',async({page})=>{
    const UrlHrm='https://ctcorphyd.com/SureshIT/login.php'
    const User='sureshit'
    const Passwrd='sureshit'

    await page.goto(UrlHrm);
    await page.locator("//input[@name='txtUserName']").fill(User);
    await page.locator("//input[@name='txtPassword']").fill(Passwrd);
    await page.locator("//input[@name='Submit']").click();
//Performing Iframe
    const frame=await page.frameLocator('#rightMenu');
    await frame.getByRole('button', { name: 'Add' }).click();
    await frame.locator("//input[@name='txtEmpLastName']").fill("Sainath");
    await frame.locator("//input[@name='txtEmpFirstName']").fill('Boya') 
//Performing File Upload Method
    await frame.locator("//input[@name='photofile']").setInputFiles('c:\\Users\\user\\Downloads\\Selenium_Java_Zero_to_Hero_Roadmap_1.docx')
    await page.waitForTimeout(5000)
    await frame.getByRole('button',{name:'Save'}).click();
    await page.waitForTimeout(4000);
})