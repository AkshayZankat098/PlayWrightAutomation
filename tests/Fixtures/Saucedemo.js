import { test as base, expect } from '@playwright/test';
import { Saucedemo_Login } from '../../pages/Saucedemo_POMs/Saucedemo_Login.js';
import { EndToEnd_Purchase } from '../../pages/Saucedemo_POMs/EndToEnd_Purchase.js';
import { Sorting_AddRemove } from '../../pages/Saucedemo_POMs/Sorting_AddRemove.js';


export const test = base.extend({

  // Login Page Object
  loginPage : async ({ page }, use) => {

    const loginPage = new Saucedemo_Login(page);
    await use(loginPage);

  },

  // EndToEndPurchasePage Page Object
  EndToEndPurchasePage : async ({ page }, use) => {

    const EndToEndPurchasePage = new EndToEnd_Purchase(page);
    await use(EndToEndPurchasePage);

  },

  // Sorting and Add/Remove Page Object
    Sorting_AddRemove: async ({ page }, use) => {
      await page.goto("/inventory.html");
      await use(new Sorting_AddRemove(page));
    },

}); 

export { expect };
