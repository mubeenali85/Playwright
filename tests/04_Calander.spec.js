const { test, expect } = require('@playwright/test');

test('Calender', async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers")

    const monthNum = "6";
    const date = "15";
    const year = "2027"
    const expectedList=[monthNum,date,year]


    await page.locator(".react-date-picker__inputGroup").click()
    await page.locator(".react-calendar__navigation__label").click()
    await page.locator(".react-calendar__navigation__label").click()
    await page.getByText(year).click()
    await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNum-1)).click()
    await page.locator("//abbr[text()='"+date+"']").click()

    //now validate the date entered matches the initial input value

    const inputs = page.locator(".react-date-picker__inputGroup input")

    for(let i =0; i<expectedList.length;i++)
        {
            const value = await inputs.nth(i).inputValue();
            expect(value).toEqual(expectedList[i]);
     
        }


})
