const { test, expect } = require('@playwright/test');

test('Client App Login using getBy feature', async ({ page }) => {
    //login to the app, find zara coat4 and add to cart
    const products = page.locator('.card-body')
    const productName = 'ZARA COAT 3'
    const email = "anshika@gmail.com"
    await page.goto("https://rahulshettyacademy.com/client")
    await page.getByPlaceholder("email@example.com").fill(email)
    await page.getByPlaceholder("enter your passsword").fill("Iamking@000")
    await page.getByRole("button", { name: "Login" }).click()
    await page.waitForLoadState('networkidle')
    await page.locator(".card-body b").first().waitFor()

    await page.locator(".card-body").filter({ hasText: "ZARA COAT 3" }).getByRole("button", { name: "Add To Cart" }).click()

    //since there are many "add to cart" and "cart". We wanted to click on "Cart" on top. to avoid
    //confusion, first locate li tag as listitem, then search for "Cart"
    await page.getByRole("listitem").getByRole("button", { name: "Cart" }).click()
    await page.locator("div li").nth(0).waitFor()      //waits for car products are displayed

    await expect(page.getByText("ZARA COAT 3")).toBeVisible()
    await page.getByRole("button", { name: "Checkout" }).click()

    await page.getByPlaceholder("Select Country").pressSequentially("ind", { delay: 150 });

    //wait for the dropdown INdia to select
    await page.getByRole("button",{name:"India"}).nth(1).click()


    await page.getByText("PLACE ORDER").click()

    await expect(page.getByText("Thankyou for the order.")).toBeVisible()

});