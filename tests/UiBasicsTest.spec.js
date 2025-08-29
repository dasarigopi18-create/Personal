const {test, expect} = require('@playwright/test');

const flipkartTitle = "Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!";

test('PlayWright Automation', async function browserContext({browser}) {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://letcode.in/test");
    await page.locator(".card-footer a").nth(0).textContent();
    const differentOptions = await page.locator(".card-footer a").allTextContents();
    console.log(differentOptions)

    // await page.locator(".card-footer-item").getByText("Edit").click();
    // await page.locator("[placeholder$='Enter first & last name']").fill("Gopi Dasari");
    // console.log(await page.locator("label[for='name']").getByText('Enter your full Name').textContent());
    // console.log(await page.locator("[placeholder$='Enter first & last name']").textContent());

})
test('PlayWight Automation Using Page', async({page}) => {

    await page.goto("https://flipkart.com/");
    await expect(page).toHaveTitle(flipkartTitle);
})
// test('Get Product Details from RahulShetty Academy', async ({page}) => {
//     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//     await page.locator("#username").fill("rahulshettyacademy");
//     await page.locator("#password").fill("learning");
//     await page.locator("#signInBtn").click();
//     await page.locator(".card-title a").nth(1).textContent();
//     const pageTitles = await page.locator(".card-title a").allTextContents();
//     console.log(pageTitles);
// })