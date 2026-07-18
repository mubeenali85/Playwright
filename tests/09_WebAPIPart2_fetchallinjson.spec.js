/*Usually if you want to reuse the token, you fetch token using API
then inject into local storage. So next time you dont have to login
But there are some banking projects in which , just token alone is not enough
there might be some details in cookies too that need to be injected to the browser
in such cases we fetch all the local storage, cookies etc into a json file
inject this json to the browser you are using which will help in injecting all
details to the browser

test.beforeAll(async ({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()
    <do login here>
    await context.storageState({path:'state.json'})
    rememeber the json of all token details are injected at browser/context level and not at the page
    becuase there will be multiple pages, all pages will need the authentication, cookiues etc
    now create a new context
     webContext = await browser.newContext({storageState:'state.json'})
     the create a page from the new webContext in the test case
     const page = await webContext.newPage()
*/

const {test, expect }= require('@playwright/test')
let webContext;
const email = "anshika@gmail.com"

test.beforeAll(async ({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()
    
    const password = "Iamking@000"
    await page.goto("https://rahulshettyacademy.com/client")
    await page.locator("#userEmail").fill(email)
    await page.locator("#userPassword").fill(password)
    await page.locator("[value='Login']").click()
    await page.locator(".card-body b").first().waitFor() 
    await context.storageState({path:'state.json'})
    webContext = await browser.newContext({storageState:'state.json'})
})

test("test",async ()=>{

 //login to the app, find zara coat4 and add to cart
 const page = await webContext.newPage()
 const products = page.locator('.card-body')
 const productName = 'ZARA COAT 3'
 await page.goto("https://rahulshettyacademy.com/client")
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

})