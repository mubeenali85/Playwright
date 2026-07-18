const { test, expect } = require('@playwright/test');

test('Screenshots', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
 
   const framesPage = page.frameLocator('#courses-iframe')
   await framesPage.locator("li a[href*='lifetime-access']:visible").click() 
    await page.screenshot({path: 'screenshot.png'})    //this will take screenshot of complete page
    
   const textCheck =  await framesPage.locator(".text h2").textContent()
   
   console.log(textCheck.split(" ")[1])

})

test('Check visible/hidden ', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    await expect(page.locator("#displayed-text")).toBeVisible()
    await page.locator("#displayed-text").screenshot({path: 'locatorscreenshot.png'})  //screenshot of the element
    await page.locator("#hide-textbox").click()
    await expect(page.locator("#displayed-text")).toBeHidden()

})

test.only('Visual testing ', async ({ page }) => {
    await page.goto("https://www.realtime.com/")
    expect(await page.screenshot()).toMatchSnapshot('landing1.png')

})