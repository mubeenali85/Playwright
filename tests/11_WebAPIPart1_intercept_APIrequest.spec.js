const { test, expect, request } = require('@playwright/test');
/*
How to intercept the request (not response), and route it to a different
id to fetch the product detaisl not belonging to the profile
First when you have to do get API call on a product. Instead route to a get api call
to a product id not belonging to the user profile. It should display not authorized user error
    await page.locator("button[routerlink*='myorders']").click()
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6a17289a17ee3e78bac86061' })
    )
*/

test('Security test request intercept', async ({ page }) => {


    //login
    const email = "anshika@gmail.com"
    await page.goto("https://rahulshettyacademy.com/client")
    await page.getByPlaceholder("email@example.com").fill(email)
    await page.getByPlaceholder("enter your passsword").fill("Iamking@000")
    await page.getByRole("button", { name: "Login" }).click()
    await page.locator(".card-body b").first().waitFor()

    await page.locator("button[routerlink*='myorders']").click()
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6a17289a17ee3e78bac86061' })
    )
    await page.locator("button:has-text('View')").first().click()
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order")


});


