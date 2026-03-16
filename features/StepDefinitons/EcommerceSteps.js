const { test, expect } = require('@playwright/test');
const {Given, When, Then } = require('@cucumber/cucumber')
const { PageObjectManager } = require('../../tests/PageObjects/PageObjectManager');
const playwright = require('playwright');

 Given('A login to Ecommerce Application with {string} and {string}', async function (username, password) {

    const loginPage = this.pageObjectManager.getLoginPage(); //getting the LoginPage object
    await loginPage.goToLoginPage();            //navigating to the login page
    await loginPage.login(username, password); //performing login action with test data
         });

 When('Add the item {string} to the cart', async function (productName) {
    const dashboardPage = this.pageObjectManager.getDashboardPage(); //getting the DashboardPage object
    await dashboardPage.searchProduct(productName); //searching and adding product to cart
    await dashboardPage.goToCart(); //navigating to cart
         });

Then('Verify the item {string} is displayed in the cart', async function (productName) {
          const cartPage = this.pageObjectManager.getCartPage(); //getting the CartPage object
          await cartPage.verifyProductInCart(productName); //verifying the product is present in the cart
          await cartPage.goToCheckout(); //navigating to checkout page
         });
             
 When('Enter valid details and place the order', async function () {
       const orderReviewPage = this.pageObjectManager.getOrderReviewPage(); //getting the OrderReviewPage object
       await orderReviewPage.selectCountry("India"); //selecting the country
       this.orderId = await orderReviewPage.placeOrder(); //placing the order and grabbing the order id
       console.log(this.orderId);//storing the order id in a variable for later use
});

Then('Verify the order is present in the order history page.', async function () {
    const dashboardPage = this.pageObjectManager.getDashboardPage(); //getting the DashboardPage object
    await dashboardPage.goToOrders(); //navigating to orders page
   const orderHistoryPage = this.pageObjectManager.getOrderHistoryPage(); //getting the OrderHistoryPage object
   await orderHistoryPage.verifyOrderHistory(this.orderId); //verifying the order is present in the order history page using the order id
    expect(this.orderId.includes(await orderHistoryPage.getOrderId())).toBeTruthy(); //verifying the order id is present in the order history page   
         });





// New Step Definitions for ErrorValidations.feature

Given('A login to Ecommerce2 Application with {string} and {string}', async function (username2, password2) {
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/"); //navigating to the login page
    console.log(await this.page.title()); //printing the title of the page to verify we are on the correct page
    await this.page.locator("[type='text']").fill(username2);//filling the username input with test data
    await this.page.locator("[type='password']").fill(password2);//filling the password input with test data
    await this.page.locator("#signInBtn").click(); //performing login action with test data
         });

 Then('Verify the error message {string} is displayed', async function (errorMessage) {
     const errorText = await this.page.locator("[style*='block']").textContent(); //locating the error message element and getting its text content
     await expect(errorText).toContain(errorMessage); //verifying the error message is displayed with the expected text
     console.log(errorText); //printing the error message to verify we are getting the correct message

         });

