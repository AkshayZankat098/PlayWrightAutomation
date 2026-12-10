import { test, expect } from '../Fixtures/Saucedemo.js';

test.use({ storageState: '.auth/standard.json' });

test("Inventory sorts by name and price in both directions", async ({Sorting_AddRemove}) => {
  
  console.log("Test Case 08 Started : Inventory sorts by name and price in both directions");

  await Sorting_AddRemove.selectSortingOption("Name (A to Z)");
  const namesAscending = await Sorting_AddRemove.getProductNames();
  expect(namesAscending).toEqual([...namesAscending].sort());

  await Sorting_AddRemove.selectSortingOption("Name (Z to A)");
  const namesDescending = await Sorting_AddRemove.getProductNames();
  expect(namesDescending).toEqual([...namesDescending].sort().reverse());

  await Sorting_AddRemove.selectSortingOption("Price (low to high)");
  const pricesAscending = await Sorting_AddRemove.getProductPrices();
  expect(pricesAscending).toEqual([...pricesAscending].sort((a, b) => a - b));

  await Sorting_AddRemove.selectSortingOption("Price (high to low)");
  const pricesDescending = await Sorting_AddRemove.getProductPrices();
  expect(pricesDescending).toEqual([...pricesDescending].sort((a, b) => b - a));

  console.log("Test Case 08 END");

});
