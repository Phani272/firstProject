const { test, expect } = require('@playwright/test'); /// its like a import statement for every test

//()=> respresents Anonymous function-In this anonymous functions we have to tell to take 
//async represents asyncronous - for every await test - one time async needs to be present in the code 

test('Browser Context First PlayWright Test', async({browser})=>  ////test with new Browser and with new page
{
//intializing new browser with new page       
        const context=await browser.newContext();
        const page = await context.newPage();
//Navigating to URL 
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        console.log(page.title()); //prints the title name -Console.log is the type javascript print statement.
//Creating refernce varibles and calling it anywhre
//Entering wrong creds and printing the error message that has shown.
        const Username = page.locator('input#username');
        const Password = page.locator('input[type="password"]');
        const Signin = page.locator('input[type="submit"]');
        await Username.fill('rahulshetty');
        await Password.fill('learning');
        await Signin.click();
        console.log(await page.locator("[style*='block']").textContent());//tetContent refers it will extract the content when its dynamically displayed.
//Verifying the text is it crt or not by assertion using expect.
        await expect(page.locator("[style*='block']")).toContainText('Incorrect');

//Enterimg correct creds 

       // await Username.fill(''); //clear the already entered test if we give empty space inside fill 
        await Username.fill('rahulshettyacademy');
        await Password.fill('Learning@830$3mK2');
        await Signin.click();
//Printing the multiple webelements with locators.
        console.log(await page.locator("h4.card-title>a").nth(0).textContent());//if we found more elements we can get the elements by nth selector -nth selector is acts as a array so it will starts with [0,1,2,3...]
        console.log(await page.locator("h4.card-title>a").nth(3).textContent());//or we can use first, second , third... like words to get the elements.

});

//test.only('Page First Playwright test', async({page})=> ///test with new page directly and only is the keyword where the only tests wil, trigger when we run the modules.
// test('Page First Playwright test', async({page})=>
// {

//     await page.goto("https://www.google.com");
//     console.log(page.title());
//     await expect(page).toHaveTitle("Google");
// });


