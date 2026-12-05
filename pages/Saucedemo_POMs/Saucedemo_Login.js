import { apps, getSauceDemoCredentials } from "../../config/apps.js";

export class SaucedemoLoginPage {

  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByRole("textbox", { name: "Username" });
    this.passwordInput = page.getByLabel("Password");
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.errorMessage = page.getByTestId("error");
  }

  async open() {
    await this.page.goto(apps.saucedemo.baseURL);
  }

  async loginAs (role) {
    const credentials = getSauceDemoCredentials(role);
    await this.loginWithCredentials(credentials.username, credentials.password);
  }

  async loginWithCredentials(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async openProtectedInventoryWhileLoggedOut() {
    await this.page.goto(
      new URL("/inventory.html", apps.saucedemo.baseURL).toString(),
    );
  }
}
