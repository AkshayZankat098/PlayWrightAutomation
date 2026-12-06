import { test as base, expect } from '@playwright/test';
import { SaucedemoLoginPage } from '../../pages/Saucedemo_POMs/Saucedemo_Login.js';

export const test = base.extend({

  // Login Page Object
  loginPage : async ({ page }, use) => {

    const loginPage = new SaucedemoLoginPage(page);
    await use(loginPage);

  }

});

export { expect };
