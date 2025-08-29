const {test, expect} = require('@playwright/test');

test('UI Controls', async ({page}) => {

    // const context = await browser.newContext();
    // const page = await context.newPage();

    const documentLink = page.locator("[href*='qasummit']");
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill("learning");
    const dropdowns = page.locator("select.form-control");
    await dropdowns.selectOption("Teacher");
    await page.locator("[type='radio'][value='user']").click();
    await page.locator(".btn-success").click();
    expect(page.locator("[type='radio'][value='user']")).toBeChecked();
    await page.locator("[type='checkbox']").click();
    expect(page.locator("[type='checkbox']")).toBeChecked();
    await page.locator("[type='checkbox']").uncheck();
    expect(await page.locator("[type='checkbox']").isChecked()).toBeFalsy();
    await expect(documentLink).toHaveAttribute("class", "blinkingText");
    await page.locator("#signInBtn").click();


})

test("Handling Multiple Tabs", async ({browser}) => {

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents']");

    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        documentLink.click(),
    ])
    const text = await newPage.locator(".red").textContent();
    const email = text.split(" ")[4];
    console.log(email);
    await page.bringToFront();
    await page.locator("#username").fill(email);
    console.log(await page.locator("#username").textContent());
    
})

test("Successfull Placing Order In FlipKart", async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.amazon.in/");
    await page.locator("#twotabsearchtextbox").fill("Latest IPhones");
    await page.locator("[value='Go']").click();
    // const allMobiles = (await page).locator(".a-size-medium span").allTextContents();
    // console.log(allMobiles);
    
    const [productPage] = await Promise.all([
        await context.waitForEvent('page'),
        
     await page.locator(".a-size-medium span").last().click()
    ]);

    // await productPage.waitForLoadState('networkidle');
    await productPage.locator("#buy-now-button").click();
    await productPage.locator("#ap_email_login").fill("Dasarigopi18@gmail.com");
    await productPage.locator("[type='submit']").click();
    await productPage.locator("#ap_password").fill("Sahiti@2704");
    await productPage.locator("[type='submit']").click();
    await page.bringToFront();
    // (await page).pause();
    await page.locator(".a-size-medium span").first().click();
})