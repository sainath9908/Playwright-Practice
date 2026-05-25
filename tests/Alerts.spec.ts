import{test } from "@playwright/test"

test('validate the Alerts in Application', async({page})=>{
    const UrlHrm='https://ctcorphyd.com/SureshIT/login.php'
    const User='sureshit'
    
   //Alert Method
    page.on('dialog',async(dialog)=>{
        console.log("Alert:",dialog.message());
        await dialog.accept();
    });
    
    await page.goto(UrlHrm);
    await page.locator("//input[@name='txtUserName']").fill(User);
    await page.waitForTimeout(5000)
    await page.locator("//input[@name='Submit']").click();
    await page.waitForTimeout(3000)

})