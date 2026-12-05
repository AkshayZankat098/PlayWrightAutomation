import { test, expect } from "../fixtures/saucedemo.fixture.js";
import { EndToEndPurchasePage } from "../../pages/Saucedemo_POMs/EndToEnd_Purchase.js";

test("Successful end-to-end checkout @smoke @regression @standard_user", async ({
  productsPage,
}) => {
  const checkoutPage = new EndToEndPurchasePage(productsPage.page);

  await productsPage.addProductToCart("Sauce Labs Backpack");
  await expect(productsPage.cartBadge).toHaveText("1");
  await checkoutPage.completePurchase("Jordan", "Lee", "390001");

  await expect(checkoutPage.page).toHaveURL(/checkout-complete\.html$/);
  await expect(checkoutPage.completeHeader).toHaveText(
    "Thank you for your order!",
  );
});

test("Checkout reports a missing first name @regression @standard_user", async ({
  productsPage,
}) => {
  const checkoutPage = new EndToEndPurchasePage(productsPage.page);

  await productsPage.addProductToCart("Sauce Labs Backpack");
  await checkoutPage.submitCheckoutWithoutFirstName("Lee", "390001");

  await expect(checkoutPage.errorMessage).toHaveText(
    "Error: First Name is required",
  );
  await expect(checkoutPage.page).toHaveURL(/checkout-step-one\.html$/);
});
