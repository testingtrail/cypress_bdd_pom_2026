import { BasePage } from './BasePage';
import type { Users } from '../support/types';

export class LoginPage extends BasePage {
  protected readonly path = '/';

  login(username: string, password: string): void {
    this.typeIfPresent('username', username);
    this.typeIfPresent('password', password);
    this.byTestId('login-button').click();
  }

  /**
   * Logs in through the UI only the first time for each user. cy.session caches the
   * cookies + storage, and later tests restore them in milliseconds.
   * Use it when login is a precondition, not the thing under test.
   */
  loginWithSession(userKey: string): void {
    cy.fixture<Users>('users').then((users) => {
      const user = users[userKey];
      if (!user) {
        throw new Error(`User "${userKey}" not found in cypress/fixtures/users.json`);
      }

      cy.session(
        userKey,
        () => {
          this.visit();
          this.login(user.username, user.password);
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
  }
}

// One shared instance: tests import this, never `new LoginPage()`
export const loginPage = new LoginPage();
