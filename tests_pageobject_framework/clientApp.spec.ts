//const { test, expect } = require('@playwright/test');
import {expect, Locator, Page, test} from '@playwright/test'

//const {LoginPage} = require('../pageobjects/LoginPage')
//const {DashboardPage} = require('../pageobjects/DashboardPage')
//const { POManager } = require('../pageobjects/POManager')
import { POManager} from "../pageobjects_ts/POManager";
const dataset = JSON.parse(JSON.stringify(require('../utils/TestData.json')))
//covert the JSON file --> String --> then convert to JSON Object --> name that object as dataset

for (const data of dataset){
test(`Client App Login ${data.productName}`, async ({ page }) => {
    //const loginPage = new LoginPage(page)
    //const dashboardPage = new DashboardPage(page)
    const poManager = new POManager(page)
    const loginPage = poManager.getLoginPage()
    const dashboardPage = poManager.getDashboardPage()
    const cartPage = poManager.getCartPage()
    const ordersReviewPage = poManager.getOrdersReviewPage()
    const ordersHistoryPage = poManager.getOrdersHistoryPage()

    const products = page.locator('.card-body')
    //const productName = 'ZARA COAT 3'
    //const username = "mathewjohnkuw@gmail.com"
    //const password = "Iamking@000"
    const url = "https://rahulshettyacademy.com/client"

    await loginPage.goTo(url)
    await loginPage.validLogin(data.username, data.password)
    await dashboardPage.searchProductAddCart(data.productName)
    await dashboardPage.navigateToCart()
    await cartPage.VerifyProductIsDisplayed(data.productName)
    await cartPage.CheckOut()

    await ordersReviewPage.searchCountryAndSelect("ind", "India")
    await ordersReviewPage.VerifyEmailId(data.username)
    const orderId = await ordersReviewPage.SubmitAndGetOrderId()
    console.log(orderId);
    await dashboardPage.navigateToOrders()
    await ordersHistoryPage.searchOrderAndSelect(orderId)
    const orderIDdetails = await ordersHistoryPage.getOrderId()
    expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();

})

}