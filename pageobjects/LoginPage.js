
class LoginPage {

    constructor(page){
    this.page = page
    this.userName = page.locator("#userEmail")
    this.password = page.locator("#userPassword")
    this.signInButton =   page.locator("[value='Login']")
    this.products = page.locator(".card-body b")
    }

    async goTo(url){
       await this.page.goto(url) 
    }
    async validLogin(username,password){
        await this.userName.fill(username)
        await this.password.fill(password)
        await this.signInButton.click()
        await this.products.first().waitFor() 
    }
}

module.exports = {LoginPage}
