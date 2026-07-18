
//find a text "Mubeen" in second column, replace the correspnding price to 350
const ExcelJs = require('exceljs')
const {test,expect} = require('@playwright/test')

async function writeExcel(searchText,replaceText,change,filePath) {
    const workbook = new ExcelJs.Workbook()
    await workbook.xlsx.readFile(filePath)
    const worksheet = workbook.getWorksheet('Sheet1')
    const output = await readExcel(worksheet,searchText)
    const cell = worksheet.getCell(output.row,output.column+change.colChange)
    cell.value =replaceText
    await workbook.xlsx.writeFile(filePath)
}


async function readExcel(worksheet,searchText) {
    let output = { row: -1, column: -1 }
    worksheet.eachRow((row, rowNum) => {
        row.eachCell((cell, colNum) => {
            if (cell.value === searchText) {
                output.row = rowNum
                output.column = colNum
                console.log(output.row)
                console.log(output.column)
            }
        })
    })
    return output;
}

//writeExcel("Mubeen","350",{rowChange:0, colChange:2},"./download.xlsx")

test('download,edit value,and upload file and  validation',async({page})=>{
await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html')

const downloadPromise = page.waitForEvent('download')   //waits for event download to complete
await page.getByRole("button",{name:'Download'}).click()
await downloadPromise;      //waits until promise is resolved

const textSearch = "Mango"
const updateValue = '350'
await writeExcel(textSearch,updateValue,{rowChange:0, colChange:2},"C:/Users/mubeen/Downloads/download.xlsx")
await page.locator("#fileinput").click()
await page.locator("#fileinput").setInputFiles("C:/Users/mubeen/Downloads/download.xlsx")
//Note: rememeber setInputFiles() will only work if the dom for upload button has attribute as <input type="file"
const textlocator = page.getByText(textSearch)
const desiredRow = await page.getByRole('row').filter({has: textlocator})       //scope reduced to row where the search text is available
await expect(desiredRow.locator("#cell-4-undefined")).toContainText(updateValue)  //scope reduced to row where the search text is available


})