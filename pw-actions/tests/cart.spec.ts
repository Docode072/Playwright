import {test} from "@playwright/test";
import {LoginPage} from '../pages/LoginPage'
import {InventoryPage} from '../pages/InventoryPage'
import {CartPage} from '../pages/CartPage';
test.beforeEach(async({page})=>{
    const loginPage = new LoginPage(page);
    loginPage.goto();
    loginPage.login('standard_user', 'secret_sauce');

});

test("TC07 Add Single Product", async({page})=>{
    
    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    
    const cart = new CartPage(page);
    await cart.verifyCartCount(1);


});

test("TC08 Add Multiple Products", async({page})=>{

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    
    const cart = new CartPage(page);
    cart.verifyCartCount(2);
});

test("TC09 Remove Product", async({page})=>{

     const inventoryPage = new InventoryPage(page);
     await inventoryPage.addToCart('Sauce Labs Backpack');
     await page.click('.shopping_cart_link');

     const cart = new CartPage(page);
     cart.removeProduct('Sauce Labs Backpack');

});

test('TC10 Verify Cart Persistence', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addToCart('Sauce Labs Backpack');

  // Navigate around
  await page.click('.shopping_cart_link');
  await page.click('#continue-shopping');
  await page.click('.shopping_cart_link');

  const cartPage = new CartPage(page);
  await cartPage.verifyProductExists('Sauce Labs Backpack');
});

