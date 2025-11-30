const {test, expect} = require('@playwright/test');

test('Playwright101 Certification', async({page}) => {
    const message = "Welcome to LambdaTest";
    await page.goto("https://www.lambdatest.com/selenium-playground");
    await page.getByRole('link', {name: 'Simple Form Demo'}).click();
    expect(await page.url()).toContain("simple-form-demo");
    await page.getByPlaceholder("Please enter your Message").fill(message);
    await page.locator("#showInput").click();
    await page.waitForTimeout(2000);
    const yourMessage = await page.locator("#message").textContent();
    expect(yourMessage).toEqual(message);
})
test('PlayWright 101, Drag & Drop', async({page}) => {
    await page.goto("https://www.lambdatest.com/selenium-playground");
    await page.getByRole('link', {name: 'Drag & Drop Sliders'}).click();
    let number = await page.locator("#rangeSuccess").textContent();
    while(parseInt(number) < 95) {
            await page.locator("#slider3 [type='range']").focus();
        page.keyboard.press("ArrowRight");
        number = await page.locator("#rangeSuccess").textContent();
        }
        await page.waitForTimeout(2000);
        
    expect(parseInt(number)).toEqual (95);
    await page.pause();

})
test('Input Form Validation', async({page}) => {
    await page.goto("https://www.lambdatest.com/selenium-playground");
    await page.getByRole('link', {name: 'Input Form Submit'}).click();
    await page.locator("#seleniumform [type='submit']").click();
    page.on('dialog', async dialog => {
        const Alertmessage = dialog.message();
        console.log(`Alert message is:  ${Alertmessage}`);
        await dialog.accept();
    })
   await page.locator("[name='name']").fill("Gopi Dasari");
   await page.locator("#seleniumform [name='email']").fill("dasarigopi18@gmail.com");
   await page.getByPlaceholder("Password").fill("GopiDasari");
   await page.getByPlaceholder("Company").fill("Lambda");
   await page.getByPlaceholder("Website").fill("dasari's.com");
   await page.locator("[name='country']").selectOption('United States');
    await page.getByPlaceholder('City').fill("Bapatla");
    await page.getByPlaceholder('Address 1').fill("Bapatla");
    await page.getByPlaceholder('Address 2').fill("Bapatla");

    await page.getByPlaceholder('State').fill("AP");
    await page.getByPlaceholder('Zip code').fill("522259");
    await page.locator("#seleniumform [type='submit']").click();
    expect(await page.locator(".success-msg").textContent()).toEqual("Thanks for contacting us, we will get back to you shortly.")

    await page.pause();
})