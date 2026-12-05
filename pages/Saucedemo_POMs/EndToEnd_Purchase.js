export class EndToEndPurchasePage {

  constructor(page) {

    this.page = page;
    this.cartLink = page.getByTestId("shopping-cart-link");
    this.checkoutButton = page.getByTestId("checkout");
    this.firstName = page.getByTestId("firstName");
    this.lastName = page.getByTestId("lastName");
    this.postalCode = page.getByTestId("postalCode");
    this.continueButton = page.getByTestId("continue");
    this.finishButton = page.getByTestId("finish");
    this.errorMessage = page.getByTestId("error");
    this.completeHeader = page.getByTestId("complete-header");

  }

  async completePurchase (firstName, lastName, postalCode) {

    await this.cartLink.click();
    await this.checkoutButton.click();
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
    await this.finishButton.click();
    
  }

  async submitCheckoutWithoutFirstName(lastName, postalCode) {
    await this.cartLink.click();
    await this.checkoutButton.click();
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }
}
