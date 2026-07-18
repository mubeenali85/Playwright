const { test, expect, request } = require('@playwright/test');
const {APIUtils} = require('./utils/APIUtils')
const loginPayLoad = {
    userEmail: "anshika@gmail.com",
    userPassword: "Iamking@000"
}

const orderPayload = { orders: [{ country: "India", productOrderedId: "6960eac0c941646b7a8b3e68" }] }
//let token;
//let orderId
let response

const fakePayLoadOrders = {data:[],message:"No Orders"}  //if there were no orders to display, api payload would have looked like this
test.beforeAll(async () => {
    //Login API
    const APIContext = await request.newContext()
    const apiUtils = new APIUtils(APIContext,loginPayLoad)
    response = await apiUtils.createOrder(orderPayload)
    
});

test.only('Intercept the network and go to orders tab and verify that no order message is displayed even when there is many orders in the page', async ({ page }) => {
    //Use the token to login
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, response.token
    )


    await page.goto("https://rahulshettyacademy.com/client")
    

     /*
        When user hits the Order link
        API call to get orders is sent
        API response is received
        Playwright will in intercept the response and provide the fake response
        Though order link has many orders, playwright will intercept in such away that there are no orders
        When no orders are there, then it will display "no order" message
        So tester can test if the functionality works that when there is no orders in a user profile
        There shows a message that are no orders to display

        route will route to the new get order api url

         await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/620c7bf148767f1f1215d2ca", async route=>{
      const response = await page.request.fetch(route.request())          //this is real response so far
      let body = fakePayLoadOrders;
        route.fulfill({                                 //.fullfill() will render the response to browser
            response,
            body,                                       //here we are intercepting the response and giving fake api payload by overriding the body
        })                                              //if we had not given body with fakepayload, the route woudl have rendered the actual response to the browser
    }
)


        All above steps to rout should be done before clicking on orders. playwright should be made aware in advance

        */

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/620c7bf148767f1f1215d2ca", async route=>{
      const response = await page.request.fetch(route.request())          //this is real response so far
      let body = JSON.stringify(fakePayLoadOrders);  //fakePayLoadOrders is javascript, convert it to JSON here
        route.fulfill({                                 //.fullfill() will render the response to browser
            response,
            body,                                       //here we are intercepting the response and giving fake api payload by overriding the body
        })                                              //if we had not given body with fakepayload, the route woudl have rendered the actual response to the browser
    }
)
    await page.locator("button:has-text('ORDERS')").click()
    await page.pause()
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/620c7bf148767f1f1215d2ca")
    console.log(await page.locator(".mt-4").textContent())
   

});


