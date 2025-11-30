const ExcelJs = require('exceljs');
const {test, expect} = require('@playwright/test');

async function exploreExcel(item, replacedItem, change, filePath) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const sheet = workbook.getWorksheet("Sheet1");
   const output = await readExcel(sheet, item);
   // First We are identifying in which Row and Column we have the values
   // then we are changing column number according to which cell we need to update the value
    const cell = sheet.getCell(output.row, output.col + change.colsChange);
    cell.value = replacedItem;
    await workbook.xlsx.writeFile(filePath);
};

async function readExcel(sheet, item) {
    let output = {row: -1, col: -1};
    sheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, cellNumber) => {
            if(cell.value === item) {
                output.row = rowNumber;
                output.col = cellNumber;
            }
        })
    })
    return output;

}

test('Download Excel File, update File Content', async ({page}) => {

    const textSearch = "Mango";
    const updatedValue = '350';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', {name: 'Download'}).click();
    await downloadPromise;
    exploreExcel(textSearch, updatedValue, {rowsChange: 0, colsChange: 2}, "/Users/gopidasari/Downloads/download.xlsx");
    await page.locator("#fileinput").click();
    await page.locator('#fileinput').setInputFiles("/Users/gopidasari/Downloads/download.xlsx");
    const textLocator = page.getByText(textSearch);
    const desiredRow = await page.getByRole('row').filter({has: textLocator});
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updatedValue);
    

})