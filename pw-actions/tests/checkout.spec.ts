import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import {CheckoutPage} from '../pages/CheckoutPage'

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('standard_user', 'secret_sauce');
});

test('TC11 Successful Checkout', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addToCart('Sauce Labs Backpack');

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.startCheckout();
  await checkoutPage.enterDetails('Himanshu', 'Singh', '201301');
  await checkoutPage.finishCheckout();
  await checkoutPage.verifySuccessMessage();
});

test('TC12 Checkout Without First Name', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addToCart('Sauce Labs Backpack');

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.startCheckout();
  await checkoutPage.enterDetails('', 'Singh', '201301');
  await checkoutPage.verifyErrorMessage('Error: First Name is required');
});

test('TC13 Checkout Without Postal Code', async ({ page }) => {
  const inventoryPage = new InventoryPage(page);
  await inventoryPage.addToCart('Sauce Labs Backpack');

  const checkoutPage = new CheckoutPage(page);
  await checkoutPage.startCheckout();
  await checkoutPage.enterDetails('Himanshu', 'Singh', '');
  await checkoutPage.verifyErrorMessage('Error: Postal Code is required');
});
