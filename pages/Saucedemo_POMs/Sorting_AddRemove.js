export class Sorting_AddRemove {
  
  constructor(page) {

    this.page = page;
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.productNames = page.getByTestId("inventory-item-name");
    this.productPrices = page.getByTestId("inventory-item-price");

  }

  async selectSortingOption(option) {
    await this.sortDropdown.selectOption(option);
  }

  async getProductNames() {
    return this.productNames.allTextContents();
  }

  async getProductPrices() {
    const prices = await this.productPrices.allTextContents();
    return prices.map((price) => Number(price.replace("$", "")));
  }

}
