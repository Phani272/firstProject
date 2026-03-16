const { test, expect } = require('@playwright/test');

// Promise.all() is a method that allows you to run multiple asynchronous operations in parallel and wait for all of them to complete. It takes an iterable (usually an array) of promises and returns a single promise that:
// - ✅ Resolves when all input promises are fulfilled.
// - ❌ Rejects immediately if any input promise is rejected.

// This ensures:
// - You wait for the new page to open (waitForEvent('page'))
// - While simultaneously clicking the link that triggers it
// Both actions are asynchronous, and Promise.all() ensures they’re coordinated properly.


test.describe('@Web', () => {
test('Child Windows Handle @Web', async({browser})=> // @Web is a tag to identify the test case as a web test case, we can use this tag to run only web test cases or exclude web test cases while running the tests
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
   console.log(text);

// - Purpose: Splits the string text at the @ symbol.
// - Result: You get an array with two parts:
// - arrayText[0]: Everything before @
// - arrayText[1]: Everything after @
// Purpose: Takes the second part (after @) and splits it again at the first space " "

    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").textContent());

//the Difference between TExtContent and ValueInput;
//TextCOntent wont grab the text from UI when the text is entered in runtime 
//InputValue will get the text when we want to print the text or grab the text in runtime.

    console.log(await page.locator("#username").inputValue());

 })
});