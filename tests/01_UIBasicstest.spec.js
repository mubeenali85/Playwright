const { test, expect } = require('@playwright/test');


test('Browser context testcase', async ({ browser }) => {

    //browser.newContext()
    /*
    It creates a new browsing context for isolated sessions
    This line of code creates a new browser content. Each context allows the testing to be isolated
    from others, meaning cookies and sessions will not intefere with each other, which is essential
    for independent user sessions 
    */
    const context = await browser.newContext()      //Chrome - plugin/cookies blank
    const page = await context.newPage();            //open page in browser 
    const signIn = page.locator('#signInBtn')
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await page.locator('#username').fill("rahulshetty")  //incorrect username
    await page.locator('#password').fill("Learning@830$3mK2")
    await page.locator('#signInBtn').click()
    console.log(await page.locator("[style*='block']").textContent())         //no need to explicityly wait until error element message is displayed
    await expect(page.locator("[style*='block']")).toContainText("Incorrect username/password.")
    await page.locator('#username').fill("")
    await page.locator('#username').fill("rahulshettyacademy")
    await signIn.click()
    //to get the first product element
    //console.log(await page.locator(".card-body a").first().textContent())  OR
    console.log(await page.locator(".card-body a").nth(0).textContent())
    const cardTitles = page.locator(".card-body a")
    const allTitles  = await cardTitles.allTextContents()
    console.log(allTitles)

});


test('Page fixture testcase', async ({ page }) => {

    // const context = await browser.newContext()      //Chrome - plugin/cookies blank
    // const page = await context.newPage();            //open page in browser 
    //for default you dont need above 2 steps. Just add "page" fixture in function instead of "browser"

    await page.goto("https://google.com")
    console.log(await page.title())
    await expect(page).toHaveTitle("Google")


});



test('Waits for network state to be idle to proceed', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client")
    await page.locator("#userEmail").fill("anshika@gmail.com")
    await page.locator("#userPassword").fill("Iamking@000")
    await page.locator("[value='Login']").click()
    //console.log(await page.locator(".card-body b").nth(0).textContent())
    //await page.waitForLoadState('networkidle')        //waits for network state to be idle
    await page.locator(".card-body b").first().waitFor()        //if above line does not work, then use waits for first element to be displayed
    const allTitles = await page.locator(".card-body b").allTextContents()
    console.log(allTitles)
});

test('UI Controls', async ({ page }) => {

    const signIn = page.locator('#signInBtn')
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    await page.locator('#username').fill("rahulshettyacademy")  //incorrect username
    await page.locator('#password').fill("Learning@830$3mK2")
    
    const dropdown =page.locator('select.form-control')
    await dropdown.selectOption("consult")
    await page.locator(".radiotextsty").last().click()
    await page.locator("#okayBtn").click()
    await expect(page.locator(".radiotextsty").last()).toBeChecked()
    await page.locator('#signInBtn').click()
    //await page.pause()
    //to see if blinking text is present
    const documentLink = page.locator("[href*='documents-request']")
    await expect(documentLink).toHaveAttribute('class','blinkingText')

});


test('Child Window Handle', async ({ browser }) => {
    const context = await browser.newContext()      //Chrome - plugin/cookies blank
    const page = await context.newPage();            //open page in browser 

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    const documentLink = page.locator("[href*='documents-request']");

    const [newPage,] =await Promise.all([context.waitForEvent('page'),
    documentLink.click(),])
    
        
    //event when a new page is created in the background
    /*
    when user clicks on the link, then context.waitforevent('page') if new page is 
    opened will  be executed. but by the time link is already opened. so waitforevent missed
    to capture the new page. So waitforevent should be in listening stage to capture the new
    page opened in the background when clicked on the link.

    So we use promise.all()
    there are 3 stages of promise- pending, rejected, fullfilled

    we wrap event to capture new page opening, and clicking on the link to open new page in a promise
    so both gets resolved
    promise.all returns array of promises

    inside a promise, it will iterate both steps until both promises are fullfilled.
        waitforevent will return a new page
        clicking on the link has nothing to return
    
    in promise.all we are not using async await
    because we want it be executed asynchrnously meaning in parallel not synchonously one after the other
    async await means wait for the asycnhronous line to complete before moving to next one

    but inside promise.all we want it to be asynchrnouse meaning execute in parallel

    */
    const text = await newPage.locator(".red").textContent()
    const arrayText =text.split("@")
    const domain = arrayText[1].split(" ")[0]
    console.log(domain)
    await page.locator('#username').fill(domain)
    const temp = await page.locator('#username').inputValue()
    console.log(temp)

});


test('Client App Login', async ({ page }) => {
    //login to the app, find zara coat4 and add to cart
    const products = page.locator('.card-body')
    const productName = 'ZARA COAT 3'
    const email = "anshika@gmail.com"
    await page.goto("https://rahulshettyacademy.com/client")
    await page.locator("#userEmail").fill(email)
    await page.locator("#userPassword").fill("Iamking@000")
    await page.locator("[value='Login']").click()
    await page.locator(".card-body b").first().waitFor() 
    //chaining concept of locators
    const count = await products.count()
    for (let i=0;i<count;i++){
            if(await products.nth(i).locator('b').textContent() ===productName){      //webelement chaining
                await products.nth(i).locator('text= Add To Cart').click()
                break;
            }
    }
    await page.locator("[routerlink*='cart']").click()
    await page.locator("div li").nth(0).waitFor()      //waits for car products are displayed
    const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible()
    expect(bool).toBeTruthy()
    await page.locator("text=Checkout").click()
    await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });

    //wait for the dropdown INdia to select
    const dropdown = page.locator(".ta-results")
    await dropdown.waitFor()

    const optionsCount = await dropdown.locator("button").count()
    for (let i=0;i<optionsCount;i++)
        {
         let text = await dropdown.locator("button").nth(i).textContent()
         if (text.trim()==="India"){
            await dropdown.locator("button").nth(i).click()
            break;

         }
    }
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email)
    await page.locator(".action__submit").click()
    await expect(page.locator(".hero-primary")).toContainText("Thankyou")
    const id = await page.locator(".em-spacer-1 .ng-star-inserted").textContent()
    console.log(id)
    const orderID = id.replace(/\|/g, '').trim();
    console.log(orderID)

    //tbody tr.ng-star-inserted:nth-child(1) td:nth-child(6)
    await page.locator("button:has-text('ORDERS')").click()
    await page.locator("tbody").waitFor()
    const rows = await page.locator("tbody tr")


    for (let i=0;i<await rows.count();i++){
        
        const rowOrderID = await rows.nth(i).locator("th").textContent()
        if(orderID.includes(rowOrderID))
        {
            await rows.nth(i).locator("button").first().click();
            break;

        }
        
    }
   const orderIDdetails = await page.locator("div.col-text").textContent()
   await expect(orderID.includes(orderIDdetails)).toBeTruthy()

});