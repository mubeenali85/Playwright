//practise
const { test, expect, request } = require('@playwright/test')
const { APIUtils2 } = require("./utils/APIUtils2")
const loginPayload = { userEmail: "anshika@gmail.com", userPassword: "Iamking@000" }
const orderPayload = { orders: [{ country: "India", productOrderedId: "6960ea76c941646b7a8b3dd5" }] }
let response;
test.beforeAll(async () => {

    const APIContext = await request.newContext()
    const apiUtils2 = new APIUtils2(APIContext, loginPayload)
    response = await apiUtils2.createOrder(orderPayload)
})

test('test', async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value)
    }, response.token
)

await page.goto("https://rahulshettyacademy.com/client/#/dashboard/dash")



})



