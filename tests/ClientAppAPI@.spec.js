const {test, expect} = require('@playwright/test');

let webcontext;

test.beforeAll(async ({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.locator("#userEmail").fill("dasarigopi18@gmail.com");
    await page.locator("#userPassword").fill("Samhi@0207");
    await page.locator("[type='submit']").click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path: 'state.json'});
    webcontext = await browser.newContext({storageState: 'state.json'});


})

test('Client App Automation_Part2', async function APITest() {

    const page = await webcontext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");
    const titles = await page.locator('.btn-custom').allTextContents();
    console.log(titles);
    
});