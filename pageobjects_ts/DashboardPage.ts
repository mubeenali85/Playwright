import {expect, Locator, Page} from '@playwright/test'
export class DashboardPage {

    products: Locator;
    productsText : Locator;
    cart : Locator;
    cartProds:Locator;
    orders : Locator;


    constructor(page : Page) {
        this.products = page.locator(".card-body")
        this.productsText = page.locator(".card-body b")
        this.cart = page.locator("[routerlink*='cart']")
        this.cartProds = page.locator("div li")
        //this.orders = page.locator("button:has-text('ORDERS')")
           this.orders = page.locator("button[routerlink*='myorders']");
    }


    async searchProductAddCart(productName:string) {
        const titles = await this.productsText.allTextContents()
        console.log(titles)
        //chaining concept of locators
        const count = await this.products.count()
        for (let i = 0; i < count; i++) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                await this.products.nth(i).locator('text= Add To Cart').click()
                break;
            }
        }

    }

    async navigateToCart() {
        await this.cart.click()
        //await this.cartProds.nth(0).waitFor()      //waits for car products are displayed
    }

    async navigateToOrders() {
        await this.orders.click();
    }

}
module.exports = { DashboardPage }