import * as XLSX from 'xlsx';

const workbook = XLSX.readFile('c:\\Users\\user\\Downloads\\Testdta.xlsx');
const sheet = workbook.Sheets[workbook.SheetNames[0]];

//convert the sheet data to JSON format
const data : any[] = XLSX.utils.sheet_to_json(sheet);

//get the total number of rows in the sheet
const totalrows = data.length;
console.log("Total number of rows in the sheet : "+totalrows);

//read the data row by row
for(let rownumber=0; rownumber<totalrows; rownumber++){
const empid = data[rownumber].EmpID;
const empname = data[rownumber].EmpName;
const empemail = data[rownumber].EmpEmail;
const empno = data[rownumber].EmpNo;
console.log(empid+" || "+empname+" || "+empemail+" || "+empno);
}

//write data to the sheet
XLSX.utils.sheet_add_aoa(sheet,[["Suresh IT"]],{origin:"F6"});
XLSX.writeFile(workbook,'c:\\Users\\user\\Downloads\\Testdta.xlsx');
console.log("Data written successfully to the sheet");


