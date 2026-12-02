import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
  protected readonly path = '/inventory.html';

  /** Finds the product card by its visible name and clicks its "Add to cart" button */
  addProduct(productName: string): void {
    cy.contains('[data-test="inventory-item"]', productName).find('button').click();
  }

  cartBadge(): Cypress.Chainable<JQuery<HTMLElement>> {
    return this.byTestId('shopping-cart-badge');
  }

  openCart(): void {
    this.byTestId('shopping-cart-link').click();
  }
}

// One shared instance: tests import this, never `new InventoryPage()`
export const inventoryPage = new InventoryPage();
