const { test, expect, request } = require('@playwright/test'); //importing the request from playwright

const dataPayload = { "userEmail": "phani0987@gmail.com", "userPassword": "Iamking@000" };//payload for the login API
let token; //variable to store the token 
test.beforeAll(async()=> //runs once before all tests in the file
{
    //API login and getting the token
    const ApiContext = await request.newContext(); //creating a new API context
    const response = await ApiContext.post('https://rahulshettyacademy.com/api/ecom/auth/login', { data: dataPayload });//making a post request to the login API
    expect(response.ok()).toBeTruthy(); //verifying the response is ok
    const responseBody = await response.json();//getting the response body
    token = responseBody.token;//grabbing the token from the response body
    console.log(token);
    
});

test("Client App Login", async({page})=>
{
    //setting the token in the local storage
    page.addInitScript(value => {window.localStorage.setItem('token', value);}, token);
    await page.goto("https://rahulshettyacademy.com/client/");
    await page.waitForLoadState('networkidle'); // Wait until network is idle and page is fully loaded 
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
});