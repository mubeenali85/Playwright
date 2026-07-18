const { test, expect, request } = require('@playwright/test');
/*
How to block API request mid way
Suppose you dont want the css api's to load or display any images on the page for automation testying
to avoid slowlness
you can see in network tab, under ALL
there is an api to load .css or images like .jpg,png,.jpeg
you can abort it to so those wont be rendered to the browser page and continue with testing the functionality

here '**//*' means regular expression for any url before and after /
    await page.route('**//*.css',route=>route.abort())              -- added addiitonal slash to avoid comment issue
    await page.route('**//*.{jpg,png,jpeg}}',route=>route.abort())
*/

test('Abort api request', async ({ page }) => {
     page.on('request',request=>console.log(request.url()))             //to log all api request in the console
     page.on('response',response=>console.log(response.url(),response.status())) //to log all api repsonse and status code
    await page.route('**/*.css',route=>route.abort())
    //login
    const email = "anshika@gmail.com"
    await page.goto("https://rahulshettyacademy.com/loginpagePractise")
    //await page.pause()
});


