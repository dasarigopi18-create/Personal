const {test, expect} = require('@playwright/test');

test('Calendar Validations', async({page}) => {
    const year = '2027';
    const month = 'June';
    const day = '27';
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.getByText(year).click();
    await page.getByText(month).click();
    await page.getByText(day).nth(1).click();
    await page.locator(".react-date-picker__inputGroup").waitFor();
    console.log(await page.locator(".react-date-picker__inputGroup").textContent());
    expect(await page.locator(".react-date-picker__inputGroup").textContent()).toEqual(`06/${day}/${year}`);


    


    await page.pause();
})