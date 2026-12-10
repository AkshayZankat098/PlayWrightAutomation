import { apps } from '../../config/apps.js';

export class Saucedemo_Login {

  constructor(page) {

    this.page = page;
    this.usernameInput = page.getByRole("textbox", { name: "Username" });
    this.passwordInput = page.getByLabel("Password");
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.errorMessage = page.locator("h3[role='alert']");
  }

  async open() {
    await this.page.goto(apps.SauceDemo.baseURL);
  }

    async loginWithCredentials(username, password) {
      await this.usernameInput.fill(username);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
    }

  async openProtectedInventoryWhileLoggedOut() {
    await this.page.goto(new URL("/inventory.html", apps.SauceDemo.baseURL).toString());
  }
}
