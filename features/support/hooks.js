const { Before, setDefaultTimeout, After, BeforeStep, AfterStep, Status} = require('@cucumber/cucumber');
const { PageObjectManager } = require('../../tests/PageObjects/PageObjectManager');
const playwright = require('playwright');

setDefaultTimeout(60 * 1000); // 60 seconds timeout

Before(async function () { //this hook will run before each scenario
    const browser = await playwright.chromium.launch({headless: false});//launching the browser
    const Context = await browser.newContext();//creating a new browser context
    this.page = await Context.newPage();//creating a new page in the browser context
    this.pageObjectManager = new PageObjectManager(this.page); //this is used as a World constructor to make the pageObjectManager available across all step definitions
});

After(function () { //this hook will run after each scenario
    console.log("Exit Browser"); //you can also add code to close the browser here if needed
});

BeforeStep(function () { //this hook will run before each step
 
});

AfterStep(async function (result) { //this hook will run after each step
    if (result.status === Status.FAILED) 
    {
        await this.page.screenshot({path: 'screenshot.png'}); //taking a screenshot if the step fails and saving it in the screenshots folder with a unique name
    }
});


