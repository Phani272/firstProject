// PetstoreLogin.spec.js
const { test } = require('@playwright/test');
const { LoginPage } = require('./PageObjects/LoginPage');

test('Petstore Login Test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.clickSignIn();
  await loginPage.login('j2ee', 'j2ee');
  await loginPage.expectOnCatalogPage();
});
