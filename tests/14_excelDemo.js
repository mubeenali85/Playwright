/*
This is not a playwright test case
this is basic javascript
to run this first go inside tests folders
>> cd tests
>> node 14_excelDemo.js

//Write all code inside the function, to resolve synchronous issue
//Else the code wont run
*/

const ExcelJs = require('exceljs')

async function exceTest() {
    const workbook = new ExcelJs.Workbook()     //create object of the class exceljs and access its methods
    await workbook.xlsx.readFile('./download.xlsx')

    const worksheet = workbook.getWorksheet('Sheet1')

    //now worksheet entire details of Sheet1 tab
    //row holds entire row value, rowNum is the row it is pointing to
    worksheet.eachRow((row, rowNum) => {                //this is outer forloop

        //cell holds value in each cell and colNumber is the column it is currently reading the cell value
        row.eachCell((cell, colNumber) => {                    //this is inner for loop
            console.log(cell.value)
        })
    })
}


exceTest()

