import { test } from '@playwright/test';
import * as XLXS from "xlsx";

test('Validate Excel with Playwright', async ({ page }) => {
    const workbook = XLXS.readFile("c:\\Users\\user\\Documents\\TestData.xlsx");
    const sheet = workbook.Sheets['Logins']
    const data: any = XLXS.utils.sheet_to_json(sheet);
    console.log(data);

    //Read the data row by row
    const excelusername = data[0].Username;
    const excelpassword = data[0].Password;
    // console.log("Username is:",excelusername);
    // console.log("Password is:",excelpassword);

    //Test data apply with automation script
    await page.goto("https://ctcorphyd.com/SureshIT/login.php")
    console.log("Application Opened")
    await page.locator("//input[@name='txtUserName']").fill(excelusername)
    await page.locator("//input[@name='txtPassword']").fill(excelpassword);
    await page.locator("//input[@name='Submit']").click();

    // Screenshot
    await page.screenshot({ path: 'c:\\Users\\user\\Documents\\login.png', fullPage: true })
    await page.getByText("Logout").screenshot({ path: 'c:\\Users\\user\\Documents\\logout.png' })



})
