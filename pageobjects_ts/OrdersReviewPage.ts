
//const {expect} = require('@playwright/test')
import {expect, Locator, Page} from '@playwright/test'

export class OrdersReviewPage {

page: Page;
dropdown: Locator;
country: Locator;
emailId: Locator;
submit: Locator;
orderConfirmationText: Locator;
orderId: Locator;


    constructor(page : Page) {
        this.page = page;
        this.dropdown = page.locator(".ta-results")
        this.country = page.locator("[placeholder*='Country']")
        this.emailId = page.locator(".user__name [type='text']")
        this.submit = page.locator(".action__submit")
        this.orderConfirmationText = page.locator(".hero-primary")
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted")
    }


    async searchCountryAndSelect(countryCode : string, countryName: string) {
        await this.country.pressSequentially(countryCode, { delay: 150 });
        //wait for the dropdown INdia to select
        await this.dropdown.waitFor()
        const optionsCount = await this.dropdown.locator("button").count()
        for (let i = 0; i < optionsCount; i++) {
            let text:any;
              text = await this.dropdown.locator("button").nth(i).textContent()
            if (text.trim() === countryName) {
                await this.dropdown.locator("button").nth(i).click();
                break;
            }
        }
    }

    async VerifyEmailId(username:string) {
        await expect(this.emailId.first()).toHaveText(username)
    }

    async SubmitAndGetOrderId() {
        await this.submit.click()
        await expect(this.orderConfirmationText).toContainText(" Thankyou for the order. ")
        let id:any;
         id = await this.orderId.textContent()
        return id.replace(/\|/g, '').trim();
    }

}


module.exports = { OrdersReviewPage }