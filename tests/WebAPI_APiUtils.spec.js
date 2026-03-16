
const {test, expect, request} = require('@playwright/test');
const {APiUtils} = require('../utils/APiUtils');  //importing the APiUtils class

const loginPayLoad = {userEmail:"anshika@gmail.com",userPassword:"Iamking@000"};  //payload for the login API
const orderPayLoad = {orders:[{country:"Cuba",productOrderedId:"68a961459320a140fe1ca57a"}]}; //payload for create order API
 
 
let response;
test.beforeAll( async()=>
{
   const apiContext = await request.newContext(); //creating a new API context
   const apiUtils = new APiUtils(apiContext,loginPayLoad); //creating an object of APiUtils class
   response =  await apiUtils.createOrder(orderPayLoad); //calling the createOrder method and storing the response
 
})
 
 
//create order is success
test('@API Place the order', async ({page})=>
{ 
await page.addInitScript(value => {window.localStorage.setItem('token',value);}, response.token ); //setting the token in the local storage
await page.goto("https://rahulshettyacademy.com/client");
 await page.locator("button[routerlink*='myorders']").click();
 await page.locator("tbody").waitFor();
const rows = await page.locator("tbody tr");
 
 
for(let i =0; i<await rows.count(); ++i)
{
   const rowOrderId =await rows.nth(i).locator("th").textContent();
   if (response.orderId.includes(rowOrderId))
   {
       await rows.nth(i).locator("button").first().click();
       break;
   }
}
const orderIdDetails =await page.locator(".col-text").textContent();
//await page.pause();
expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
 
});
 