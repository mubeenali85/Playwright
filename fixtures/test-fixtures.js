

const {test: base}= require('@playwright/test')
const {LoginPage} = require('../pageobjects/LoginPage')
const {DashboardPage} = require('../pageobjects/DashboardPage')

const test = base.extend({

    loginPage: async ({page},use)=>{
        const loginPage = new LoginPage(page)
        await use(loginPage)
    },
     dashboardPage: async ({page},use)=>{
        const dashboardPage = new DashboardPage(page)
        await use(dashboardPage)
    }
})
module.exports ={test}
