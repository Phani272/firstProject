const { test, expect } = require('@playwright/test'); 

test("Client App Login", async({page})=>
{
    
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("phani0987@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("#login").click();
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
    await page.locator("div li").first().waitFor(); //waiting for the first product to be visible in the cart page
    const bool = await page.locator("h3:has-text('Zara Coat 3')").isVisible(); //verifying the product is visible in the cart page
    expect(bool).toBeTruthy();
    await page.locator("text=Checkout").click(); //clicking on the checkout button
    await page.locator("[placeholder*='Country']").pressSequentially("ind",{delay:100}); //pressing the keys one by one with delay
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor(); //waiting for the dropdown to be visible
    const optionsCount = await dropdown.locator("button").count(); //count of the options in the dropdown
    for(let i=0;i<optionsCount;i++) //iterating through all the options
    {
        const text = await dropdown.locator("button").nth(i).textContent(); //grabbing the text of each option
        if(text === " India") //checking the text with the required option
        {
            await dropdown.locator("button").nth(i).click(); //clicking on the required option
            break;
        }
    }
    expect (page.locator(".user__name [type='text']")).toHaveText("phani0987@gmail.com"); //verifying the email is correct
    await page.locator (".action__submit").click(); //clicking on the submit button to place the order
    await page.locator(".hero-primary").toHaveText(" Thankyou for the order. "); //verifying the order is placed
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent(); //grabbing the order id
    console.log(orderId);
    await page.locator("button[routerlink*='myorders']").click(); //clicking on the my orders button
    await page.locator("tbody").waitFor(); //waiting for the table to be visible
    const rows = page.locator("tbody tr");
    for(let i=0;i<await rows.count();i++) //iterating through all the rows
    {
        const rowOrderId = await rows.nth(i).locator("th").textContent(); //grabbing the order id of each row
        if(orderId.includes(rowOrderId)) //checking the order id with the required order id
        {
            await rows.nth(i).locator("button").first().click(); //clicking on the view button of the particular order
            break;
        }
    }
    const orderIdDetails = await page.locator(".col-text").textContent(); //grabbing the order id from the order details page
    expect(orderId.includes(orderIdDetails)).toBeTruthy(); //verifying the order id is correct
    
});
