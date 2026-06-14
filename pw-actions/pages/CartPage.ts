import {expect, Page} from "@playwright/test";

export class CartPage{
    constructor(private page : Page){}

    async verifyCartCount(expectedCount : number){
        const badge = this.page.locator('.shopping_cart_badge');

        await expect(badge).toHaveText(expectedCount.toString());
    }

    // remove product by Name
    async removeProduct(productName : string){
        const productCard = this.page.locator('.cart_item')
          .filter({ hasText: productName });
        await productCard.locator('button').click();
    }

    // verify product is removed
    async verifyProductRemoved(productName : string){
        const productCard = this.page.locator('.cart_item')
          .filter({ hasText: productName });
        await expect(productCard).toHaveCount(0);
    }

    // Verify product still exists in cart
    async verifyProductExists(productName: string) {
        const productCard = this.page.locator('.cart_item')
            .filter({ hasText: productName });
        await expect(productCard).toHaveCount(1);
    }
}