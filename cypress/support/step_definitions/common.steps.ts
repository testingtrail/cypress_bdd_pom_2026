import { Given, Then } from '@badeball/cypress-cucumber-preprocessor';
import { inventoryPage } from '../../pages/InventoryPage';
import { loginPage } from '../../pages/LoginPage';

// Steps shared by more than one feature live here

Given('I am logged in as {string}', (userKey: string) => {
  loginPage.loginWithSession(userKey); // cached with cy.session, see pages/LoginPage.ts
  inventoryPage.visit();
});

Then('I should see the {string} page', (pageTitle: string) => {
  inventoryPage.title().should('have.text', pageTitle);
});

// Every page uses the same error banner, so any page object can read it
Then('I should see the error {string}', (message: string) => {
  loginPage.errorMessage().should('be.visible').and('contain.text', message);
});
