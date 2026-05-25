import { expect,test } from "@playwright/test";

test('TC001-Validate the Login with Assertion',async({page})=>{

const Url="https://ctcorphyd.com/EBanking_build1/"
const Username='admin';
const Password='admin';
await page.goto(Url)
await expect(page).toHaveURL(Url);
console.log('URl is showing as',Url)
await expect(page).toHaveTitle('E-Banking')
console.log("Title is swowing as",'E-Banking')
await page.getByRole('link',{name:'Admin'}).click();
await page.getByPlaceholder('Enter Username').fill(Username);
await page.getByPlaceholder('Enter Password').fill(Password);
await page.waitForTimeout(3000)
await page.getByRole('button',{name:'Login'}).click();
await page.waitForTimeout(3000)
await expect(page).toHaveTitle('E-Banking :: Admin ::');

//await expect(page.getByText('Admin')).toBeVisible();

})