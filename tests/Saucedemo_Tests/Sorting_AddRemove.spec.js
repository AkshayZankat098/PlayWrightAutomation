import { test, expect } from "../fixtures/saucedemo.fixture.js";

test("Inventory sorts by name and price in both directions @regression @standard_user", async ({
  productsPage,
}) => {
  await expect(productsPage.productNames).not.toHaveCount(0);

  await productsPage.selectSortingOption("az");
  const namesAscending = await productsPage.getProductNames();
  expect(namesAscending).toEqual([...namesAscending].sort());

  await productsPage.selectSortingOption("za");
  const namesDescending = await productsPage.getProductNames();
  expect(namesDescending).toEqual([...namesDescending].sort().reverse());

  await productsPage.selectSortingOption("lohi");
  const pricesAscending = await productsPage.getProductPrices();
  expect(pricesAscending).toEqual([...pricesAscending].sort((a, b) => a - b));

  await productsPage.selectSortingOption("hilo");
  const pricesDescending = await productsPage.getProductPrices();
  expect(pricesDescending).toEqual([...pricesDescending].sort((a, b) => b - a));
});
