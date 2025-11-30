const {test, expect, request} = require('@playwright/test');
const {APIUtils} = require('../tests-examples/Utils/APIUtils')

const loginPayload = {userEmail: "dasarigopi18@gmail.com", userPassword: "Samhi@0207"};
const orderPayload = {orders:[{country:"India",productOrderedId:"68a961719320a140fe1ca57c"}]};
const fakePayload = {data: [], message: "No Orders"};

let response;
test.beforeAll( async () => {
const apiContext = request.newContext();
const apiUtils = new APIUtils(apiContext, loginPayload);
response = await apiUtils.createOrder(orderPayload);

})
test('Client App Automation', async function browserContext({browser}) {
    const context = await browser.newContext();
    const page = await context.newPage();
    const product = page.locator(".card-body");
    const productName = "ADIDAS ORIGINAL";

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);

    }, response.token);
    

    
    await page.goto("https://rahulshettyacademy.com/client/#/");
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/6306cb1bc4d0c51f4f103b04", 
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakePayload);
            route.fulfill({
                response, body
            })
            

        }
    );
    
    await page.locator("ul [routerlink*='myorders']").click();
    await page.pause();
    await page.locator("tbody").waitFor();
    expect(await page.locator("tbody tr th").allTextContents()).toContain(response.orderId);
    for(let n = 0; n < await page.locator("tbody tr th").count(); n++) {
        if(await page.locator("tbody tr th").nth(n).textContent() === response.orderId) {
            await page.locator(".table-bordered .btn-primary").nth(n).click();
            break;
        }
    }
    expect(await page.locator(".-main").textContent()).toEqual(response.orderId);

})