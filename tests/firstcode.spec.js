const { test, expect } = require('@playwright/test');

// // 1️⃣ Using Browser Context
// test('Open a Test page with browser context', async ({ browser }) => {
//  const context = await browser.newContext();
//  const page = await context.newPage();
//  await page.goto('https://google.com');
//  expect(await page.title()).toContain('Google');
//  await context.close();
// });

// // 2️⃣ Using Direct Page Fixture
// test('Open a Test page directly', async ({ page }) => {
//  await page.goto('https://google.com');
//  expect(await page.title()).toContain('Google');
//  await page.locator('textarea[id="APjFqb"]').fill("bappam");
 

// });

// test.only('Title text has to shown', async ({ page }) => {
//  //await page.goto('https://www.automationexercise.com/login');
//  await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
//  expect(await page.title()).toBe('Practice Page');
//  const Text = page.locator('.btn').first();
//  await expect(Text).toHaveText('Home');
//  await (page.click("input[value='Alert']"));

// ///const TextSelector=page.locator('h2.title>b').first();
// ///await page.fill('input[data-qa="signup-name"]', 'Phani');
// ///await page.fill('input[data-qa="signup-email"]', 'Phani@gamil.com');
// ///await page.click('button[data-qa="signup-button"]');
// ///console.log(await page.title());
// ///await expect(page).toHaveText('Title');
// //await page.pause();
// //await expect(TextSelector).toHaveText('Enter Account Information');
// //await expect(TextSelector).toHaveCount(1);
// ///await page.click('button[data-qa="create-account"]');


