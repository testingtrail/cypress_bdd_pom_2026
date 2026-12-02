import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  protected readonly path = '/cart.html';

  items(): Cypress.Chainable<JQuery<HTMLElement>> {
    return this.byTestId('inventory-item');
  }

  checkout(): void {
    this.byTestId('checkout').click();
  }
}

// One shared instance: tests import this, never `new CartPage()`
export const cartPage = new CartPage();
