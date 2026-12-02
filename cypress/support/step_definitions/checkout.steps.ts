import { DataTable, Then, When } from '@badeball/cypress-cucumber-preprocessor';
import { cartPage } from '../../pages/CartPage';
import { checkoutPage } from '../../pages/CheckoutPage';
import { inventoryPage } from '../../pages/InventoryPage';
import type { CustomerInfo } from '../types';

When('I add {string} to the cart', (productName: string) => {
  inventoryPage.addProduct(productName);
});

When('I add the following products to the cart:', (table: DataTable) => {
  // hashes() turns each row into an object keyed by the header: { product: '...' }
  table.hashes().forEach((row) => inventoryPage.addProduct(row.product));
});

When('I go to the cart', () => {
  inventoryPage.openCart();
});

When('I check out with the following details:', (table: DataTable) => {
  const [row] = table.hashes();
  const customer: CustomerInfo = {
    firstName: row.firstName,
    lastName: row.lastName,
    postalCode: row.postalCode,
  };
  cartPage.checkout();
  checkoutPage.fillCustomerInfo(customer);
});

When('I finish the order', () => {
  checkoutPage.finish();
});

Then('the cart badge should show {int}', (count: number) => {
  inventoryPage.cartBadge().should('have.text', String(count));
});

// "item(s)" is a Cucumber Expression optional text: matches "1 item" and "2 items"
Then('the cart should contain {int} item(s)', (count: number) => {
  cartPage.items().should('have.length', count);
});

Then('I should see the order confirmation {string}', (message: string) => {
  checkoutPage.confirmationHeader().should('have.text', message);
});
