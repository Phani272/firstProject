const { test, expect } = require('@playwright/test'); 

test("Security testing", async({page})=>
{
    
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("phani0987@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle'); // Wait until network is idle and page is fully loaded 
    await page.locator('.card-body b').first().waitFor(); //waiting for the first product to be visible
    const titles = await page.locator(".card-body b").allTextContents(); //grabbing all the titles of the products
    console.log(titles);

     await page.locator("button[routerlink*='myorders']").click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*", //intercepting the network call
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6' }))//modifying the request to get the details of a different order
    await page.locator("button:has-text('View')").first().click();//clicking on the view button of the first order
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");//verifying the error message
 

});