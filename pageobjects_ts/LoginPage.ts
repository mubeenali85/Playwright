import {expect, Locator, Page} from '@playwright/test'

export class LoginPage {

    page: Page;
    userName : Locator;
    password: Locator;
    signInButton: Locator;
    products: Locator;

    constructor(page: Page){
    this.page = page
    this.userName = page.locator("#userEmail")
    this.password = page.locator("#userPassword")
    this.signInButton =   page.locator("[value='Login']")
    this.products = page.locator(".card-body b")
    }

    async goTo(url:string){
       await this.page.goto(url) 
    }
    async validLogin(username:string,password:string){
        await this.userName.fill(username)
        await this.password.fill(password)
        await this.signInButton.click()
        await this.products.first().waitFor() 
    }
}

module.exports = {LoginPage}
