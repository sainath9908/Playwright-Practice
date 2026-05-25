// import{test} from '@playwright/test';
   
// test('Validate Login functionality',async({page}) =>{

//     await page.goto("https://ctcorphyd.com/EBanking_build1/");
//     console.log("Application Opened");
//     await page.waitForTimeout(3000);
// }
// );

import { test, chromium } from '@playwright/test';

test('run only in chromium manually', async () => {
  const browser = await chromium.launch();
 // const context = await browser.newContext();
  const page = await browser.newPage();


 
  await page.goto('https://example.com');
});