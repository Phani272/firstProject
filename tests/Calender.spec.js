const{test, expect} = require('@playwright/test');
test.describe('@Web', () => {
test("Calendar", async({page})=> //@Web is a tag to identify the test case as a web test case, we can use this tag to run only web test cases or exclude web test cases while running the tests
{
    const date ='21';
    const month ='8';//August
    const year ='2023';
    const expectedList = [month, date, year];

    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click();//clicking on the date picker input box
    await page.locator(".react-calendar__navigation__label").click();//clicking on the month year label to open the month view
    await page.locator(".react-calendar__navigation__label").click();//clicking again to open the year view
    await page.getByText(year).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(month)-1).click();//selecting the month from the month view 
    await page.locator("//abbr[text()='"+date+"']").click();//selecting the date from the date view

    //verifying the date is selected correctly

    const inputs = page.locator(".react-date-picker__inputGroup__input");

    for(let i=0; i<expectedList.length; i++)
    {
        const value = await inputs.nth(i).inputValue();//getting the value of the input box
        console.log(value);
        expect(value).toBe(expectedList[i]);
    }
 
})
});
