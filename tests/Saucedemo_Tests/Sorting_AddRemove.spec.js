import { expect } from '@playwright/test';
import { test } from '../Tests_Fixtures/Objects_fixture';

test.describe('Inventory sorting tests', () => {
  test('Sort products by name A-Z', async ({ productsPage }) => {
    await productsPage.selectSortingOption('az');
    const names = await productsPage.getProductNames();

    expect(names).toEqual([...names].sort());
  });

  test('Sort products by name Z-A', async ({ productsPage }) => {
    await productsPage.selectSortingOption('za');
    const names = await productsPage.getProductNames();

    expect(names).toEqual([...names].sort().reverse());
  });

  test('Sort products by price low-high', async ({ productsPage }) => {
    await productsPage.selectSortingOption('lohi');
    const prices = await productsPage.getProductPrices();

    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('Sort products by price high-low', async ({ productsPage }) => {
    await productsPage.selectSortingOption('hilo');
    const prices = await productsPage.getProductPrices();

    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });


    test('Add 2 items and remove 1', async ({ productsPage }) => {

        // Add first product
        await productsPage.addProductToCart('Sauce Labs Backpack');
        await expect(productsPage.cartBadge).toHaveText('1');

        // Add second product
        await productsPage.addProductToCart('Sauce Labs Bike Light');
        await expect(productsPage.cartBadge).toHaveText('2');

        // Remove first product
        await productsPage.removeProductFromCart('Sauce Labs Backpack');
        await expect(productsPage.cartBadge).toHaveText('1');

        // Verify button changes back to Add to cart
        const backpack = productsPage.page.locator('.inventory_item').filter({ has: productsPage.page.getByText('Sauce Labs Backpack', { exact: true }) });

        await expect(backpack.getByRole('button', { name: 'Add to cart' })).toBeVisible();

    });




});


