const { test, expect, request } = require('@playwright/test');
const { APiUtils } = require('../utils/APiUtils');
const loginPayLoad = { userEmail: "anshika@gmail.com", userPassword: "Iamking@000" };
const orderPayLoad = { orders: [{ country: "India", productOrderedId: "67a8dde5c0d3e6622a297cc8" }] }; //payload for create order API
const fakePayLoadOrders = { data: [], message: "No Orders" };//fake payload to intercept the orders API response
 
let response; //variable to store the response of create order API
test.beforeAll(async () => {
  const apiContext = await request.newContext();//creating a new API context
  const apiUtils = new APiUtils(apiContext, loginPayLoad);//creating an object of APiUtils class
  response = await apiUtils.createOrder(orderPayLoad);//calling the createOrder method and storing the response
 
})
 
 
//create order is success
test('@SP Place the order', async ({ page }) => {
  page.addInitScript(value => {window.localStorage.setItem('token', value);}, response.token);
  await page.goto("https://rahulshettyacademy.com/client");//setting the token in the local storage and navigating to the client page
 
 
  await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",//intercepting the orders API
    async route => { //intercepting the orders API
      const response = await page.request.fetch(route.request());//fetching the original response
      let body = JSON.stringify(fakePayLoadOrders);//converting the fake payload to string
      route.fulfill(//fulfilling the route with fake response
        {
          response, //using the original response's headers and status code
          body,  //using the fake payload as body
 
        });
      //intercepting response -APi response-> { playwright fakeresponse}->browser->render data on front end
    });
 
  await page.locator("button[routerlink*='myorders']").click();//clicking on my orders button
  await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*")//waiting for the intercepted API response
 
  console.log(await page.locator(".mt-4").textContent());//grabbing the text displayed on the page after intercepting the API response
 
 
 
});
 
 
