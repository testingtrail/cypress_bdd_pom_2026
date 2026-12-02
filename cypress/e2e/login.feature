@login
Feature: Login
  As a registered customer
  I want to log in to the store
  So that I can browse and buy products

  Background:
    Given I am on the login page

  @smoke
  Scenario: Customer logs in with valid credentials
    When I log in as "standard_user"
    Then I should see the "Products" page

  @negative @regression
  Scenario Outline: Login is rejected when <reason>
    When I log in with username "<username>" and password "<password>"
    Then I should see the error "<error>"

    Examples:
      | reason                 | username        | password       | error                                                       |
      | the user is locked out | locked_out_user | secret_sauce   | Sorry, this user has been locked out.                       |
      | the password is wrong  | standard_user   | wrong_password | Username and password do not match any user in this service |
      | the username is empty  |                 | secret_sauce   | Username is required                                        |
      | the password is empty  | standard_user   |                | Password is required                                        |
