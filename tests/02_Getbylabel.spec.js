const { test, expect } = require('@playwright/test');


test('Playwright special locators get by label', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/angularpractice/")
    await page.getByLabel("Check me out if you Love IceCreams!").click()  //checks the box
    await page.getByLabel("Employed").check()           //clicks on Employed radio button
    await page.getByLabel("Gender").selectOption("Female")
  

    await page.getByPlaceholder("Password").fill("abc123")

    await page.getByRole("button",{name:'Submit'}).click()
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible()

    //getbyrole by link
    await page.getByRole("link",{name:"Shop"}).click()

    //using filter and chaining with getby feature
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click()
    

}); 