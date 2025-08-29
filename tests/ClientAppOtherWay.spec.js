const {test, expect} = require('@playwright/test');

test('Client App Automation', async function browserContext({browser}) {

    const context = await browser.newContext();
    const page = await context.newPage();
    const emailAddress = "anshika@gmail.com";
    const password = "Iamking@000";
    const product = page.locator(".card-body");
    const productName = "ADIDAS ORIGINAL";
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.getByPlaceholder("email@example.com").fill(emailAddress);
    await page.getByPlaceholder("enter your passsword").fill(password);
    await page.getByRole("button", {name: 'Login'}).click();
    await page.locator(".card-body").filter({hasText: 'ADIDAS ORIGINAL'}).getByRole('button', {name:'Add To Cart'}).click();
    await page.getByRole("listitem").getByRole('button', {name:'Cart'}).click();
    await page.waitForSelector(".cartSection");
    await page.locator(".infoWrap").getByRole("button", {name:'Buy Now'}).click();
    await page.getByPlaceholder("Select Country").pressSequentially("Ind");

    await page.waitForSelector(".ta-results button");
    await page.getByRole("button", {name:'India'}).nth(1).click();
    await page.getByText('PLACE ORDER').click();
    await expect(page.getByText("Thankyou for the order")).toBeVisible();
    await page.pause();

    

})