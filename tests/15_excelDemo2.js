const ExcelJs = require('exceljs')

async function exceTest() {
    const workbook = new ExcelJs.Workbook()   
    await workbook.xlsx.readFile('./download.xlsx')

    const worksheet = workbook.getWorksheet('Sheet1')

    //find the rownum and cell num for the row that has apple
    worksheet.eachRow((row, rowNum) => {                
        row.eachCell((cell, colNumber) => {                   
            if(cell.value ==="Apple"){
                console.log(rowNum)
                console.log(colNumber)

            }
        })
    })
}


exceTest()

