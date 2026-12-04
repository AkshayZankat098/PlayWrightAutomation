import { test as base } from '@playwright/test';
import Saucedemo_Login from '../../pages/Saucedemo_POMs/Saucedemo_Login';
import Products from '../../pages/Saucedemo_POMs/Sorting_AddRemove';

export const test = base.extend ({

  saucedemoPage : async ({ page }, use) => {
    const saucedemoPage = new Saucedemo_Login(page);
    await saucedemoPage.open();
    await use(saucedemoPage);
  },

  productsPage: async ({ page, saucedemoPage }, use) => {
    await saucedemoPage.login_With_Valid_Credentials();
    await use(new Products(page));
  },

});
