const {test, expect } = require("@playwright/test")

test("Popup Validations", async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");

    // Handling forward and backward options

    // await page.goto("https://google.com");
    // await page.goBack();
    // await page.goForward();

    // Handling Hidden and show buttons
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    await page.locator("#show-textbox").click();
    await expect(page.locator("#displayed-text")).toBeVisible();

   //Handling Alert and Confirm popups
   //page on is an event listener which listens to the dialog popup and accepts it
   // dialog is the object which is passed to the function
    page.on("dialog", dialog=>dialog.accept());//Why not await here because it is an event listener
    await page.locator("#alertbtn").click();
    await page.locator("#confirmbtn").click();

    //Handling hovering mouse on element
    await page.locator("#mousehover").hover();
    await page.locator("text=Top").click();
    
    //Handling iFrames
    const framePage = page.frameLocator("#courses-iframe");
    await framePage.locator("a[href*='lifetime-access']:visible").click();
    const text = await framePage.locator(".text h2").textContent();
    console.log(text.split(" ")[1]);
    
});

test("screenshot demo", async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");//AutomationPractice/
    await expect(page.locator("#displayed-text")).toBeVisible();//verifying the textbox is visible
    await page.locator("#displayed-text").screenshot({path:"textbox.png"});//taking screenshot of the textbox alone
    await page.locator("#hide-textbox").click();//triggering the hide button
    await page.screenshot({path:"screenshot.png"});//taking screenshot of the entire page
    await expect(page.locator("#displayed-text")).toBeHidden();//verifying the textbox is hidden

});

test.only("Visual comparison demo", async({page})=> //Visual Testing means comparing the current version of the application with the previous version to identify any unintended visual changes.
{
    await page.goto("https://flightware.com");
    expect(await page.screenshot()).toMatchSnapshot("flightware.png");//comparing the current screenshot with the baseline image

});
