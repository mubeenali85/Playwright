const ExcelJs = require('exceljs')

async function exceTest() {
    const workbook = new ExcelJs.Workbook()   
    await workbook.xlsx.readFile('./download.xlsx')

    const worksheet = workbook.getWorksheet('Sheet1')

    //replace apple with blueberry
    //leife of rowNum and colNumber is withing the eachrow and eachcell method
    //to use it outside the method, lets create object
    let output  = {row:-1,column:-1}
    worksheet.eachRow((row, rowNum) => {                
        row.eachCell((cell, colNumber) => {                   
            if(cell.value ==="Apple"){
               // console.log(rowNum)
               //console.log(colNumber)
               output.row = rowNum
               output.column = colNumber
                

            }
        })
    })

    const cell = worksheet.getCell(output.row,output.column)
    cell.value = "Blue"

    await workbook.xlsx.writeFile('./download.xlsx')   //save file
}


exceTest();     //call the function

