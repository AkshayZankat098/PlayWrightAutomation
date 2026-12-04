import {saucedemo} from '../../constants/constants';
import credentials from '../../test-data/test-data.json' with { type: 'json' };


class Saucedemo_Login {

  constructor(page) {
    this.page = page;
    this.usernameInput = page.getByRole('textbox', { name: 'Username' })
    this.passwordInput = page.getByLabel('Password')
    this.loginButton = page.getByRole('button')
  }

  async open () {
      await this.page.goto(saucedemo);
  }

  async clickLoginButton() {
    await this.loginButton.click();
  }

  async login_With_Valid_Credentials() {
    await this.usernameInput.fill(credentials.Valid.username);
    await this.passwordInput.fill(credentials.Valid.password);
    await this.clickLoginButton();
  }

  async login_With_Invalid_Credentials() {
    await this.usernameInput.fill(credentials.Invalid.username);
    await this.passwordInput.fill(credentials.Invalid.password);
    await this.clickLoginButton();
  }

  async login_With_Locked_Out_User_Credentials() {
    await this.usernameInput.fill(credentials.Locked_User.username);
    await this.passwordInput.fill(credentials.Locked_User.password);
    await this.clickLoginButton();
  } 

  async Protected_URL_While_Logged_Out () {
    await this.page.goto('https://www.saucedemo.com/inventory.html');
  }

}

module.exports = Saucedemo_Login;
