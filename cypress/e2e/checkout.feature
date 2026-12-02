@checkout
Feature: Purchase products
  As a logged-in customer
  I want to add products to my cart and check out
  So that I can buy what I need

  Background:
    Given I am logged in as "standard_user"

  @smoke
  Scenario: Customer completes a purchase of one product
    When I add "Sauce Labs Backpack" to the cart
    And I go to the cart
    Then the cart should contain 1 item
    When I check out with the following details:
      | firstName | lastName | postalCode |
      | Ada       | Lovelace | 12345      |
    And I finish the order
    Then I should see the order confirmation "Thank you for your order!"

  @regression
  Scenario: Cart badge shows how many products were added
    When I add the following products to the cart:
      | product               |
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    Then the cart badge should show 2

  @negative @regression
  Scenario: Checkout requires the customer's first name
    When I add "Sauce Labs Backpack" to the cart
    And I go to the cart
    And I check out with the following details:
      | firstName | lastName | postalCode |
      |           | Lovelace | 12345      |
    Then I should see the error "First Name is required"
