export class ProductsPage {
  constructor(page) {
    this.page = page;
    this.sortDropdown = page.getByRole("combobox", { name: "Sort products" });
    this.productNames = page.getByTestId("inventory-item-name");
    this.productPrices = page.getByTestId("inventory-item-price");
    this.cartLink = page.getByTestId("shopping-cart-link");
    this.cartBadge = page.getByTestId("shopping-cart-badge");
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

  async addProductToCart(productName) {
    const product = this.product(productName);
    await product.getByRole("button", { name: "Add to cart" }).click();
  }

  async removeProductFromCart(productName) {
    const product = this.product(productName);
    await product.getByRole("button", { name: "Remove" }).click();
  }

  async goToCart() {
    await this.cartLink.click();
  }

  product(productName) {
    return this.page.locator(".inventory_item").filter({
      has: this.page.getByText(productName, { exact: true }),
    });
  }
}
