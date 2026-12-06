import { apps, getSauceDemoCredentials } from '../../config/apps.js';

export class SaucedemoLoginPage {

  constructor(page) {

    this.page = page;
    this.usernameInput = page.getByRole("textbox", { name: "Username" });
    this.passwordInput = page.getByLabel("Password");
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.errorMessage = page.locator("h3[role='alert']");
  }

  async open() {
    await this.page.goto(apps.saucedemo.baseURL);
  }

    async loginWithCredentials(username, password) {
      await this.usernameInput.fill(username);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
    }

  async openProtectedInventoryWhileLoggedOut() {
    await this.page.goto(new URL("/inventory.html", apps.saucedemo.baseURL).toString());
  }
}
