const {test, expect, request} = require('@playwright/test');

const loginPayload = {userEmail: "anshika@gmail.com", userPassword: "Iamking@000"};

test.beforeAll( async () => {
const apiContext = request.newContext();
const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", {data: loginPayload});
expect(loginResponse.ok()).toBeTruthy();
const loginResponseJson = loginResponse.json();
const token = loginResponseJson.token;
})
test('Client App Automation', async function browserContext({browser}) {

    const context = await browser.newContext();
    const page = await context.newPage();
    const emailAddress = "anshika@gmail.com";
    const product = page.locator(".card-body");
    const productName = "ADIDAS ORIGINAL";
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill(emailAddress);
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[type='submit']").click();
    // await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    const productValues = await page.locator(".card-body b").allTextContents();
    const count = await product.count();
    for(let n = 0; n< count; n++) {
        if(await    product.nth(n).locator("b").textContent() === productName) {
            await product.nth(n).locator("text=' Add To Cart'").click();
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();
    expect(await page.locator(".cartSection h3").textContent()).toEqual(productName);
    await page.locator(".removeWrap .btn-primary").click();
    await page.locator("[value*='4542']").fill("4542 9931 9292 2293");
    await page.locator(".field.small input").nth(0).fill("999");
    await page.locator("[placeholder*='Country']").pressSequentially("ind");
    const dropdowns = page.locator(".ta-results");
    await dropdowns.waitFor();
    const optionsCount =  await dropdowns.locator("button").count();
    for(let n = 0 ; n <  optionsCount; n++) {
        if(await dropdowns.locator("button").nth(n).textContent() === ' India')
        {
            await dropdowns.locator("button").nth(n).click();
            break;
        }
    }
    expect(await page.locator("[style*='lightgray']").textContent()).toEqual(emailAddress);
    await page.locator(".action__submit").click();
    const successMessage = " Thankyou for the order. ";
    const orderID = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    const extractedId = orderID.trim().split("|")[1].trim();
    expect(await page.locator(".hero-primary").textContent()).toEqual(successMessage);
    await page.locator("ul [routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    expect(await page.locator("tbody tr th").allTextContents()).toContain(extractedId);
    for(let n = 0; n < await page.locator("tbody tr th").count(); n++) {
        if(await page.locator("tbody tr th").nth(n).textContent() === extractedId) {
            await page.locator(".table-bordered .btn-primary").nth(n).click();
            break;
        }
    }
    expect(await page.locator(".-main").textContent()).toEqual(extractedId);

})