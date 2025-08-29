const {test, expect} = require('@playwright/test');

test('Validations on Hidden Elements', async ({page}) => {
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await page.goto("https://google.com");
await page.goBack();
await expect(page.getByPlaceholder("Hide/Show Example")).toBeVisible();
await page.locator("#hide-textbox").click();
await expect(page.getByPlaceholder("Hide/Show Example")).toBeHidden();
page.on('dialog', dialog => dialog.accept());
await page.locator("#confirmbtn").click();
await page.locator("#mousehover").hover();
const framesPage = page.frameLocator("#courses-iframe");
await framesPage.locator("li [href*='lifetime']:visible").click();
const textValue = await framesPage.locator(".text h2").textContent();
console.log(textValue.split(" ")[1]);

await page.getByPlaceholder("Type to Select Countries").pressSequentially("India");
await page.pause();
})