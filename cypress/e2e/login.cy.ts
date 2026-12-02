// Plain Cypress spec (Mocha describe/it), no Gherkin.
// It reuses the same page objects as the Cucumber steps: the POM serves both styles.
import { inventoryPage } from '../pages/InventoryPage';
import { loginPage } from '../pages/LoginPage';
import users from '../fixtures/users.json'; // static import: typed automatically, no .then() needed

describe('Login (plain Cypress)', () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it('logs in with a valid user and lands on the products page', () => {
    const user = users.standard_user;

    loginPage.login(user.username, user.password);

    // Extra checks: URL, page title, products listed, session cookie, empty cart
    cy.location('pathname').should('eq', '/inventory.html');
    inventoryPage.title().should('have.text', 'Products');
    cy.get('[data-test="inventory-item"]').should('have.length', 6);
    cy.getCookie('session-username').should('have.property', 'value', user.username);
    inventoryPage.cartBadge().should('not.exist');
  });

  it('logs out and returns to the login page', () => {
    const user = users.standard_user;
    loginPage.login(user.username, user.password);

    // The menu button has no data-test attribute in SauceDemo, so we fall back to its id
    cy.get('#react-burger-menu-btn').click();
    cy.get('[data-test="logout-sidebar-link"]').click();

    cy.location('pathname').should('eq', '/');
    cy.getCookie('session-username').should('not.exist');
    cy.get('[data-test="login-button"]').should('be.visible');
  });

  it('rejects a locked-out user and stays on the login page', () => {
    const user = users.locked_out_user;

    loginPage.login(user.username, user.password);

    loginPage.errorMessage().should('contain.text', 'Sorry, this user has been locked out.');
    cy.location('pathname').should('eq', '/');
  });
});
