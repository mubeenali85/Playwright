
const {test} = require('../fixtures/test-fixtures')

test("Learning custome fixture", async ({loginPage,dashboardPage})=>{

 const url = "https://rahulshettyacademy.com/client"

    await loginPage.goTo(url)
    await loginPage.validLogin("mathewjohnkuw@gmail.com", "Iamking@000")
  
    await dashboardPage.searchProductAddCart("ZARA COAT 3")
})
