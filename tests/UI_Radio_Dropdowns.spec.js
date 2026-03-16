const { test, expect } = require('@playwright/test'); 

test("UI Chck for Radio and dropdown options" , async({page}) =>
{
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//selecting the first radio button 
     await page.locator("span.radiotextsty").first();

//selecting the Consultant option from drodown 
     await page.locator("select.form-control").selectOption("consult");
//Selecting the another radio and accepting the popup which is opened.
     await page.locator("span.radiotextsty").nth(1).click();
     await page.locator("#okayBtn").click();
//Assertion for checking the radio button is selected or not 
    await expect(page.locator("span.radiotextsty").nth(1)).toBeChecked(); // it will check whether the raio option is checked or not 
    console.log(await page.locator("span.radiotextsty").nth(1).isChecked()); // it will print the boolenan value if its checked whther true or false 
//Enabling the checkbox
    await page.locator("#terms").click();
    await expect(page.locator("#terms")).toBeChecked();

//Unchecking the check boxes 
    await page.locator("#terms").uncheck();
    expect(await page.locator("#terms").isChecked()).toBeFalsy();

//Verify Blinking Link 
     const DocumentLink = page.locator("[href*='documents-request']");
     await expect(DocumentLink).toHaveAttribute("class", "blinkingText");

});