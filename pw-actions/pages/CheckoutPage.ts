import { Page, expect } from '@playwright/test';

export class CheckoutPage {
  constructor(private page: Page) {}

  async startCheckout() {
    await this.page.click('.shopping_cart_link');
    await this.page.click('#checkout');
  }

  async enterDetails(firstName: string, lastName: string, postalCode: string) {
    await this.page.fill('#first-name', firstName);
    await this.page.fill('#last-name', lastName);
    await this.page.fill('#postal-code', postalCode);
    await this.page.click('#continue');
  }

  async finishCheckout() {
    await this.page.click('#finish');
  }

  async verifySuccessMessage() {
    await expect(this.page.locator('.complete-header'))
      .toHaveText('Thank you for your order!');
  }

  async verifyErrorMessage(expectedMessage: string) {
    await expect(this.page.locator('[data-test="error"]'))
      .toHaveText(expectedMessage);
  }
}
