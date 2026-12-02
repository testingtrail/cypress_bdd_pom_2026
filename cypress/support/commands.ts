import { loginPage } from '../pages';
import type { Users } from './types';

/**
 * Logs in once per user and caches the session (cookies + storage) with cy.session.
 * Later scenarios restore the cached session instead of repeating the UI login.
 */
Cypress.Commands.add('loginAs', (userKey: string) => {
  cy.fixture<Users>('users').then((users) => {
    const user = users[userKey];
    if (!user) {
      throw new Error(`User "${userKey}" not found in cypress/fixtures/users.json`);
    }

    cy.session(
      userKey,
      () => {
        loginPage.visit();
        loginPage.login(user.username, user.password);
        cy.location('pathname').should('eq', '/inventory.html');
      },
      {
        validate: () => {
          cy.getCookie('session-username').should('exist');
        },
        cacheAcrossSpecs: true,
      },
    );
  });
});

// TypeScript: teach Cypress.Chainable about our custom command (autocomplete + type safety)
declare global {
  namespace Cypress {
    interface Chainable {
      loginAs(userKey: string): Chainable<void>;
    }
  }
}

export {};
