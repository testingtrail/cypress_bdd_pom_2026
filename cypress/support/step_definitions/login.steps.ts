import { Given, When } from '@badeball/cypress-cucumber-preprocessor';
import { loginPage } from '../../pages/LoginPage';
import type { Users } from '../types';

Given('I am on the login page', () => {
  loginPage.visit();
});

// Credentials come from fixtures, so the feature file only names the user
When('I log in as {string}', (userKey: string) => {
  // here the fixture is loaded
  // <Users> tells TypeScript the file's shape, which is defined in types.ts
  cy.fixture<Users>('users').then((users) => {
    loginPage.login(users[userKey].username, users[userKey].password);
  });
});

// Explicit values, used by the Scenario Outline for negative cases
When('I log in with username {string} and password {string}', (username: string, password: string) => {
  loginPage.login(username, password);
});
