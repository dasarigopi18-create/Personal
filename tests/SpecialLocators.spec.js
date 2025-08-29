const {test} = require('@playwright/test');

test('Usage Of Special Locators', async ({page}) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Employed").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByPlaceholder("Password").fill("GopiDasari");
    await page.getByRole("button", {name:"Submit"}).click();
    await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
    await page.getByRole("link", {name:"Shop"}).click();
    await page.locator("app-card").filter({hasText: 'Blackberry'}).getByRole("button").click();
    await page.locator(".btn-primary").first().click();
    await page.getByRole("button", {name:"Checkout"}).click();
    await page.locator("#country").fill("India");
    // await page.locator(".suggestions a").waitFor();
    // await page.locator(".suggestions a").click();
    await page.locator(".checkbox-primary").click();
    await page.getByRole("button", {name:"Purchase"}).click();
    await page.pause();


})

test.only('Make my Trip Validation', async({page}) => {

    await page.goto("https://www.makemytrip.com/");
    await page.locator(".commonModal__close").click();
    await page.locator("[for='departure']").click();
    await page.locator("[aria-label='Next Month']").click();
    await page.waitForSelector('.todayPrice', { state: 'visible' });
    const prices = await page.locator(".todayPrice").allTextContents();

    console.log(prices);
    const convertedPrices = prices.map(a => parseInt(a.replace(",", "")));
    let highest = convertedPrices[0];
    // console.log(`Smallest Value is: ${convertedPrices.sort((a,b) => a-b)[0]}`);
    // console.log(`Highest Value is: ${convertedPrices.sort((a,b) => b-a)[0]}`);
    const countMap = {};
    convertedPrices.forEach(num => countMap[num] = (countMap[num] || 0) +1);
    console.log(countMap);
    let index = [];
    for(let n = 1; n < convertedPrices.length; n++) {
        if(convertedPrices[n] < highest) {
            highest = convertedPrices[n];
            
        }
        
        console.log(`Smallest Air Fly Value is: ${highest}`);
        
        

    }
    for(let n = 0 ; n < convertedPrices.length; n++) {
        
        if(convertedPrices[n] === highest) {
            
            index.push(n);
            await page.locator(".dateInnerCell").nth(n).click();
            break;
        }
    }
    
    
    await page.pause();

})