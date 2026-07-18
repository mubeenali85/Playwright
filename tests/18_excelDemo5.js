
//find a text "Mubeen" in second column, replace the correspnding price to 350
const ExcelJs = require('exceljs')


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

writeExcel("Mubeen","350",{rowChange:0, colChange:2},"./download.xlsx")