class Products {

    constructor(page) {
        this.page = page;
        this.sortDropdown = page.getByRole('combobox', { name: 'Sort products' });
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');

        this.addToCartButtons = (product) => product.getByRole('button', { name: 'Add to cart' });
        this.removeFromCartButtons = (product) => product.getByRole('button', { name: 'Remove' });
        this.shopping_cart_link = page.getByRole('link', { name: /Shopping Cart/ });
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    async selectSortingOption (option) {
        await this.sortDropdown.selectOption(option);
    }

    async getProductNames () {
        return this.productNames.allTextContents();
    }

    async getProductPrices() {
        const prices = await this.productPrices.allTextContents();
        return prices.map((price) => Number(price.replace('$', '')));
    }

    async addProductToCart(productName) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await this.addToCartButtons(product).click();
    return await this.shopping_cart_link.textContent();
    }

    async removeProductFromCart(productName) {
    const product = this.page.locator('.inventory_item').filter({ hasText: productName });
    await this.removeFromCartButtons(product).click();
    return await this.shopping_cart_link.textContent();
}

}
export default Products;