/**
 * Base class for every page object.
 * Holds behaviour shared by all pages (navigation, selector helpers, common elements).
 * It is abstract: you never create a BasePage directly, only its subclasses.
 */
export abstract class BasePage {
  /** Relative path of the page, resolved against `baseUrl` in cypress.config.ts */
  protected abstract readonly path: string;

  visit(): void {
    // SauceDemo is a single-page app hosted on GitHub Pages: deep links such as
    // /inventory.html answer HTTP 404 and then redirect into the app, so a non-2xx
    // status is expected here. We still assert on the page content in the steps.
    cy.visit(this.path, { failOnStatusCode: false });
  }

  /** Page heading shown by SauceDemo (e.g. "Products", "Your Cart") */
  title(): Cypress.Chainable<JQuery<HTMLElement>> {
    return this.byTestId('title');
  }

  /** Error banner shown by forms (login, checkout) */
  errorMessage(): Cypress.Chainable<JQuery<HTMLElement>> {
    return this.byTestId('error');
  }

  /** Best practice: select by dedicated test attributes, not CSS classes or text */
  protected byTestId(id: string): Cypress.Chainable<JQuery<HTMLElement>> {
    return cy.get(`[data-test="${id}"]`);
  }

  /** `cy.type('')` throws, so we only type when there is something to type */
  protected typeIfPresent(id: string, value: string): void {
    if (value) {
      this.byTestId(id).clear().type(value);
    }
  }
}
