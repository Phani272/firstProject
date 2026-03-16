const { test, expect } = require("@playwright/test")

test("Playwright Special Locators", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await expect(page.getByLabel("Check me out if you Love IceCreams!")).toBeChecked();
    await page.getByLabel("Check me out if you Love IceCreams!").uncheck();
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Male");
    await page.locator("#inlineRadio1").check();
    await expect(page.locator("#inlineRadio1")).toBeChecked();

    await page.getByPlaceholder("Password").fill("abc123");
    await page.getByRole("button", { name: "Submit" }).click();
    await page.getByText("Success! The Form has been submitted successfully.").isVisible();
    await page.getByRole("link", { name: "Shop" }).click();
//filtering the particular card
    //app-card is the parent locator
    //hasText is the text inside the app-card
    //getByRole is the child locator inside the app-card
    await page.locator("app-card").filter({ hasText: "Nokia Edge" }).getByRole("button", { name: "Add" }).click();

});