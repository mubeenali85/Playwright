//optimized version of writeexcel and readexcel functions

const ExcelJs = require('exceljs')

async function writeExcel(searchText,replaceText,filePath) {
    const workbook = new ExcelJs.Workbook()   
    await workbook.xlsx.readFile(filePath)      //it can read xlsx or json file
    const worksheet = workbook.getWorksheet('Sheet1')
    const output = await readExcel(worksheet,searchText);
    const cell = worksheet.getCell(output.row,output.column)
    cell.value = replaceText
    await workbook.xlsx.writeFile(filePath)   //save file
}

async function readExcel(worksheet,searchText)
{
        let output  = {row:-1,column:-1}
        worksheet.eachRow((row, rowNum) => {                
            row.eachCell((cell, colNumber) => {                   
                if(cell.value ===searchText){
                // console.log(rowNum)
                //console.log(colNumber)
                output.row = rowNum
                output.column = colNumber
                    

                }
            })
        })
    return output;
}

writeExcel("Man","Blue","./download.xlsx");     //call the function

