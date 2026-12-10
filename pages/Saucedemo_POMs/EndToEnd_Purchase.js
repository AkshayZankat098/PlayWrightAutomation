export class EndToEnd_Purchase {

constructor(page) {

  this.page = page;
  this.inventoryItems = page.locator(".inventory_item");
  this.addToCartButton = page.getByRole("button", { name: "Add to cart" });
  this.firstName = page.getByRole('textbox', { name: 'First Name' });
  this.lastName = page.getByRole('textbox', { name: 'Last Name' });
  this.postalCode = page.getByRole('textbox', { name: 'Zip/Postal Code' })
  this.continueButton = page.locator('[data-test="continue"]')
  this.finishButton = page.getByRole('button', { name: 'Finish' })
  this.thankyou = page.getByRole('heading', { name: 'Thank you for your order!' })
  this.errormessage = page.getByText('Error: First Name is required', { exact: true })
  this.GotoCartButton = page.locator('[data-test="shopping-cart-badge"]');
  this.checkoutButton = page.getByRole('button', { name: 'Checkout' })

}

  async addProductToCart(productName) {
    const product = this.inventoryItems.filter({ hasText: productName });
    await product.getByRole('button', { name: 'Add to cart' }).click();
    await this.GotoCartButton.click();
    await this.checkoutButton.click();
  }

  async Checkout_Your_Information (firstName, lastName, postalCode) {

    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }

  async Finish_Button () {
    await this.finishButton.click(); 
  }

}
