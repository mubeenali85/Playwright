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
test.beforeAll(async () => {
    //Login API
    const APIContext = await request.newContext()
    const apiUtils = new APIUtils(APIContext,loginPayLoad)
    response = await apiUtils.createOrder(orderPayload)
    
});

test.only('Client App Login', async ({ page }) => {
    //Use the token to login
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, response.token
    )


    await page.goto("https://rahulshettyacademy.com/client")

    await page.locator("button:has-text('ORDERS')").click()
    await page.locator("tbody").waitFor()
    const rows = await page.locator("tbody tr")

    for (let i = 0; i < await rows.count(); i++) {
        const rowOrderID = await rows.nth(i).locator("th").textContent()
        if (response.orderId.includes(rowOrderID)) {
            await rows.nth(i).locator("button").first().click();
            break;

        }

    }
    const orderIDdetails = await page.locator("div.col-text").textContent()
    await expect(response.orderId.includes(orderIDdetails)).toBeTruthy()
   

});


