const { test, expect } = require('@playwright/test'); 
const { PageObjectManager } = require('../../tests/PageObjects/PageObjectManager'); //importing the PageObjectManager class
//JSON->Stringify->Javascript Object->JSON->Stringify->Javascript Object to avoid reference issues
const dataset = JSON.parse(JSON.stringify(require('../../utils/placeOrderTestdata.json'))); //importing test data from json file and stringifying and parsing it to avoid any reference issues.

//Single test case using single set of data

// test(" App Login", async({page})=>
// {
//     const pageObjectManager = new PageObjectManager(page); //creating an object of the PageObjectManager class
//     const loginPage = pageObjectManager.getLoginPage(); //getting the LoginPage object
//     await loginPage.goToLoginPage();            //navigating to the login page
//     await loginPage.login(dataset.userName, dataset.password);   //performing login action with test data

//     const dashboardPage = pageObjectManager.getDashboardPage(); //getting the DashboardPage object
//     await dashboardPage.searchProduct(dataset.productName); //searching and adding product to cart

//     await dashboardPage.goToCart(); //navigating to cart
// });

//Test case using different data sets(username and password for diffremt iterations)

for (const data of dataset) //looping through each set of test data
{
   test(` App Login for ${data.userName}`, async({page})=>//data.username will be reflected in the test name
{
    const pageObjectManager = new PageObjectManager(page); //creating an object of the PageObjectManager class
    const loginPage = pageObjectManager.getLoginPage(); //getting the LoginPage object
    await loginPage.goToLoginPage();            //navigating to the login page
    await loginPage.login(data.userName, data.password);   //performing login action with test data and data from the loop

    const dashboardPage = pageObjectManager.getDashboardPage(); //getting the DashboardPage object
    await dashboardPage.searchProduct(data.productName); //searching and adding product to cart

    await dashboardPage.goToCart(); //navigating to cart
}); 
}