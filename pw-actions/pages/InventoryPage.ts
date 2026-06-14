import {expect, Page} from "@playwright/test";

export class InventoryPage{
    constructor(private page : Page){}

    async productsAreVisible(){

        await expect(this.page.locator('inventory_item')).toBeVisible();

    }

    async productsCountIs(){
        await expect(this.page.locator('inventory_item')).toHaveCount(6);
    }
    
    async verifyProductDetails(expectedProducts: any[]){

        for(const product of expectedProducts){
            const productLocator = this.page.locator('.inventory_item')
            .filter({hasText: product.name});

            // assertions
            await expect(productLocator.locator('.inventory_item_name')).toHaveText(product.name);
            //await expect(productLocator.locator('.inventory_item_desc')).toHaveText(product.description);
            await expect(productLocator.locator('.inventory_item_price')).toHaveText(product.price);

        } 
       
    }

    async getProductPrices(){

        const priceLocators = this.page.locator('.inventory_item_price');
        const count = await priceLocators.count();
        const prices = [];
        
        for(let i=0; i<count; i++){
            const priceText = await priceLocators.nth(i).textContent();
            if(priceText){
                const priceNumber = parseFloat(priceText.replace('$', ''));
                prices.push(priceNumber);
            }
        }
        return prices;

    }

    async sortProductsLowToHigh(){
        await this.page.selectOption('.product_sort_container', 'lohi');
    }

     // Add product to cart by name
    async addToCart(productName : string){
        const productCard = this.page.locator('.inventory_item')
        .filter({hasText : productName})

        await productCard.locator('button').click();

    }

    

}