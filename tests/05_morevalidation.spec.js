const { test, expect } = require('@playwright/test');

test.only('Check visible/hidden ', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    // await page.goto("https://google.com")  
    //how to go back
    // await page.goBack()
    //await page.goForward()

    //to check if a input field is visible or not

    await expect(page.locator("#displayed-text")).toBeVisible()
    await page.locator("#displayed-text").screenshot({path: 'locatorscreenshot.png'})
    await page.locator("#hide-textbox").click()
    await expect(page.locator("#displayed-text")).toBeHidden()

})

test('Java Popup/Dialogue validations', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")

    /*
    To access and dismiss java popup. First we write a line to listen to an event
    if a dialog or popup is opening
    so we write page.on("dialog")
    if the event occurs the accept it to type OK or dismiss it for canceling the popup
      Note: in below code we are first listening for the event. then only we are writing a line
  to open the popup. So when ever the popup occurs the listening event will be triggered
  and dialog box will be accepted or dismissed
    */
   await page.pause()
    page.on("dialog",dialog=>dialog.accept())
    //page.on("dialog",dialog=>dialog.dismiss())
    await page.locator("#confirmbtn").click()


})



test('Mouse Hover', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
 
   //mouse hover on an element, then select on Top from the list
   await page.locator("#mousehover").hover();
   await page.getByText('Top').click();

})

test('iFrames', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
 
   //iframes
   //after creating an object of frames page. then you have to use framesPage.locator()
   const framesPage = page.frameLocator('#courses-iframe')
   await framesPage.locator("li a[href*='lifetime-access']:visible").click() 
   //suppose there are 2 elements with same locator one is visible and one is hidden
   //then use :visible with the locator, it will take action on the element that is visible
   //this is important concept
   const textCheck =  await framesPage.locator(".text h2").textContent()
   console.log(textCheck.split(" ")[1])

})