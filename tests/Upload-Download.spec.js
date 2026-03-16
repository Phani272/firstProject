const ExcelJs = require('exceljs');
const { test, expect } = require('@playwright/test'); // npm install exceljs
 
async function writeExcelTest(searchText, replaceText, change, filePath) { // change = {rowChange:0,colChange:0}
  const workbook = new ExcelJs.Workbook(); // create workbook
  await workbook.xlsx.readFile(filePath); // read from file
  const worksheet = workbook.getWorksheet('Sheet1'); // assuming Sheet1 exists
  const output = readExcel(worksheet, searchText); // not async
 
  const cell = worksheet.getCell(output.row, output.column + change.colChange); // get the cell to change
  cell.value = replaceText; // update the cell value
  await workbook.xlsx.writeFile(filePath); // write back to file
}
 
// This does no async work, so don't mark it async.
function readExcel(worksheet, searchText) {
  let output = { row: -1, column: -1 }; // default if not found
  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      if (cell.value === searchText) {
        output = { row: rowNumber, column: colNumber }; // found it
      }
    });
  });
  return output; // return found cell position
}
 
//update Mango Price to 350. 
//writeExcelTest("Mango",350,{rowChange:0,colChange:2},"/Users/rahulshetty/downloads/excelTest.xlsx");
 
test('Upload download excel validation', async ({ page }) => {
  const textSearch = 'Mango'; // The text to search in the excel
  const updateValue = '350'; // The value to update in the excel
 
  await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html'); //Upload-Download-test/
 
  const download = page.waitForEvent('download'); // start waiting for the download
  await page.getByRole('button', { name: 'Download' }).click(); // click to trigger the download
  const dl = await download; // wait for the download to complete
  const filePath = 'C:\\Users\\phani\\Downloads\\download.xlsx'; // or await dl.path()
 
  // ✅ Ensure the edit finishes before upload
  await writeExcelTest(textSearch, updateValue, { rowChange: 0, colChange: 2 }, filePath); // update the excel file
 
  await page.locator('#fileinput').setInputFiles(filePath); // upload the edited file
 
  const desiredRow = await page.getByRole('row').filter({ has: page.getByText(textSearch) }); // find the row with the searched text
  await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue); // verify the updated value is present
});