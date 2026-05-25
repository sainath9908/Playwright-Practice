import { test } from "@playwright/test"

test('Validate the WebTable', async ({ page }) => {

    await page.goto('c:\\Users\\user\\Downloads\\WebTable.html');

    //To Retrive Count of the Rows
   let rows= await page.locator('//*[@id="idCourse"]/tbody/tr').count();
   console.log('Total rows:',rows);

   // To Retrive Count of Columns
   let colm= await page.locator('//*[@id="idCourse"]/tbody/tr[1]/td').count();
   console.log('Total rows:',colm);

   //To Retrive Row and Column in the Table
   let rowcolm=await page.locator('//*[@id="idCourse"]/tbody/tr/td').count();
   console.log('Total rows:',rowcolm);
  
   //To Retrive the Data from Row and Columns
   for(let i=1;i<=rows;i++){
    let Data=await page.locator("//*[@id='idCourse']/tbody/tr["+i+"]").innerText();
    console.log("Data of"+i+" rows :"+Data);
   }

})