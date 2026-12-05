import { test, expect } from "../fixtures/saucedemo.fixture.js";
import { EndToEndPurchasePage } from "../../pages/Saucedemo_POMs/EndToEnd_Purchase.js";

test("Added item has the expected price and starts checkout @regression @standard_user", async ({
  productsPage,
}) => {
  const checkoutPage = new EndToEndPurchasePage(productsPage.page);

  await productsPage.addProductToCart("Sauce Labs Backpack");
  await expect(productsPage.cartBadge).toHaveText("1");
  await productsPage.goToCart();
  await expect(
    productsPage.page.getByText("Sauce Labs Backpack", { exact: true }),
  ).toBeVisible();
  await expect(
    productsPage.page.getByText("$29.99", { exact: true }),
  ).toBeVisible();

  await productsPage.page.getByTestId("checkout").click();
  await expect(productsPage.page).toHaveURL(/checkout-step-one\.html$/);
  await expect(checkoutPage.firstName).toBeVisible();
});
