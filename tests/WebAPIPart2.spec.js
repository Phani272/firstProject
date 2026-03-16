const { test, expect } = require('@playwright/test'); 
let webContext;

test.beforeAll(async({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("phani0987@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle'); // Wait until network is idle and page is fully loaded 
    await context.storageState({path: "State.json"}); //storing the logged in state
    webContext = await browser.newContext({storageState: "State.json"}); //creating a new context with the logged in state
});

test("Client App Login", async()=>
{
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/shop");
    await page.locator('.card-body b').first().waitFor(); //waiting for the first product to be visible
    const titles = await page.locator(".card-body b").allTextContents(); //grabbing all the titles of the products
    console.log(titles);
    const products = page.locator(".card-body"); // parent locator
    const count = await products.count(); //count of the products
    const ProductName = "Zara Coat 3";
    for(let i=0;i<count;i++) ///iterating through all the products
    {
        if(await products.nth(i).locator("b").textContent() === ProductName) //checking the product name and matching with the required product
        {
            await products.nth(i).locator("text= Add To Cart").click(); //clicking on add to cart button in the particular product.
            break;
        }
    }
    //await page.pause();
    await page.locator("[routerlink*='cart']").click(); //clicking on the cart button
})