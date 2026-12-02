import { BasePage } from './BasePage';
import type { CustomerInfo } from '../support/types';

/** Covers the three checkout steps: your information → overview → complete */
export class CheckoutPage extends BasePage {
  protected readonly path = '/checkout-step-one.html';

  fillCustomerInfo(customer: CustomerInfo): void {
    this.typeIfPresent('firstName', customer.firstName);
    this.typeIfPresent('lastName', customer.lastName);
    this.typeIfPresent('postalCode', customer.postalCode);
    this.byTestId('continue').click();
  }

  finish(): void {
    this.byTestId('finish').click();
  }

  confirmationHeader(): Cypress.Chainable<JQuery<HTMLElement>> {
    return this.byTestId('complete-header');
  }
}

// One shared instance: tests import this, never `new CheckoutPage()`
export const checkoutPage = new CheckoutPage();
