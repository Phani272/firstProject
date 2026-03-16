const { test, expect } = require('@playwright/test'); 

test("Client App Login Other", async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill("phani0987@gmail.com");
    await page.getByPlaceholder("enter your passsword").fill("Iamking@000");
    await page.getByRole("button", { name: "Login" }).click();
    await page.waitForLoadState('networkidle'); // Wait until network is idle and page is fully loaded
    await page.locator('.card-body b').first().waitFor(); //waiting for the first product to be visible
    
    await page.locator(".card-body").filter({ hasText: 'Zara Coat 3' }).getByRole("button", { name: "Add To Cart" }).click(); //filtering the particular card and clicking on add to cart button
    await page.getByRole("listitem").filter({ hasText: 'Cart' }).click(); //clicking on the cart button

    await page.locator("div li").first().waitFor(); //waiting for the first product to be visible in the cart page
    await expect(page.getByText("Zara Coat 3")).toBeVisible(); //verifying the product is visible in the cart page

    await page.getByRole("button", { name: "Checkout" }).click(); //clicking on the checkout button

    await page.getByPlaceholder("Select Country").pressSequentially("ind",{delay:100}); //pressing the keys one by one with delay

    await page.getByRole("button", { name: "India" }).nth(1).click(); //clicking on the required option

    await page.getByText("Place Order").click(); //clicking on the place order button

    await expect(page.getByText("Thankyou for the order.")).toBeVisible(); //verifying the order is placed

    await page.getByRole("button", { name: " Orders" }).click(); //clicking on the my orders button

    await page.locator("tbody").waitFor(); //waiting for the table to be visible

    await page.getByRole("row", { name: "68e6ad41f669d6cb0a0619ac" }).getByRole("button", { name: "View" }).click(); //clicking on the view button of the particular order

    await expect(page.getByText("Order Summary")).toBeVisible(); //verifying the order details page is visible.
    
});