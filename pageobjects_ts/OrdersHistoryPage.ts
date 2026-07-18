import {expect, Locator, Page} from '@playwright/test'

export class OrdersHistoryPage {

    page: Page;
    orders: Locator;
    ordersTable: Locator;
    rows: Locator;
    orderIdDetails : Locator;

    constructor(page : Page) {
        this.page = page
        this.orders= page.locator("button:has-text('ORDERS')")
        this.ordersTable = page.locator("tbody")
        this.rows =page.locator("tbody tr")
        this.orderIdDetails = page.locator("div.col-text")

    }

    async searchOrderAndSelect(orderId:any) {
        await this.ordersTable.waitFor()
        //const rows = await page.locator("tbody tr")

        for (let i = 0; i < await this.rows.count(); i++) {
            const rowOrderID = await this.rows.nth(i).locator("th").textContent()
            if (orderId.includes(rowOrderID)) 
                {
                await this.rows.nth(i).locator("button").first().click();
                break;
            }
        }

    }

    async getOrderId() {

           return await this.orderIdDetails.textContent()
    }



}
module.exports = { OrdersHistoryPage }