const { test, expect } = require('@playwright/test');

test('Login Test', async({browser})=>
{
    const Context = await browser.newContext();
    const page = await Context.newPage();
    await page.goto("https://petstore.octoperf.com/actions/Catalog.action");
    await page.locator("div#MenuContent").click();
    const Username = page.locator('input[name="username"]');
    await Username.fill('j2ee');
    const Password = page.locator('input[name="password"]');
    await Password.fill('');
    await Password.fill('j2ee');
    await page.locator('input[name="signon"]').click();
    console.log(await page.locator('#WelcomeContent').textContent());
    await expect(page.locator('#WelcomeContent')).toContainText('Welcome ABC!');
    await page.locator('div#SidebarContent a[href*="categoryId=FISH"] img[src*="fish_icon.gif"]').click();
    await expect(page.locator('#Catalog')).toContainText('Fish');
    console.log(await page.locator('#Catalog').textContent());





});