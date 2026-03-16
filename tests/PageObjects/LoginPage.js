
class LoginPage {
    constructor(page) {
        this.page = page;
        this.signInLink = page.locator('a[href*="signonForm"]');
        this.usernameInput = page.locator('input[name="username"]');
        this.passwordInput = page.locator('input[name="password"]');
        this.signOnButton = page.locator('input[name="signon"]');
    }

    async goto() {
        await this.page.goto('https://petstore.octoperf.com/actions/Catalog.action');
    }

    async clickSignIn() {
        await this.signInLink.click();
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.signOnButton.click();
    }

    async expectOnCatalogPage() {
        await this.page.waitForURL(/.*\/actions\/Catalog\.action.*/);
    }
}
module.exports = { LoginPage };
