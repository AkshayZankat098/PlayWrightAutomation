import { test, expect } from "../Fixtures/Saucedemo.js";

test.use({ storageState: '.auth/standard.json' });
test.beforeEach(async ({ page }) => {
  await page.goto('/inventory.html');
});

test("Successful end-to-end purchase @smoke", async ({EndToEndPurchasePage}) => {

  console.log("Test Case 06 Started : Successful end-to-end purchase");
  await EndToEndPurchasePage.addProductToCart("Sauce Labs Backpack");
  await EndToEndPurchasePage.Checkout_Your_Information("Jordan", "Lee", "390001");
  await expect(EndToEndPurchasePage.page.getByText("Sauce Labs Backpack", { exact: true }),).toBeVisible();
  await expect(EndToEndPurchasePage.page.getByText("$29.99", { exact: true }),).toBeVisible();
  await EndToEndPurchasePage.Finish_Button();
  await expect(EndToEndPurchasePage.thankyou).toHaveText("Thank you for your order!",);

  console.log("Test Case 06 END");
});


test("Checkout reports a missing first name", async ({EndToEndPurchasePage}) => {

  console.log("Test Case 07 Started : Checkout reports a missing first name");
  await EndToEndPurchasePage.addProductToCart("Sauce Labs Backpack");
  await EndToEndPurchasePage.Checkout_Your_Information("", "Lee", "390001");
  await expect(EndToEndPurchasePage.errormessage).toHaveText("Error: First Name is required",);
  await expect(EndToEndPurchasePage.page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");
  console.log("Test Case 07 END");

});

