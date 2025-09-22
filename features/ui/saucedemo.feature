@ui
Feature: SauceDemo shopping flow
  Background:
    Given I am on the SauceDemo login page
    And I log in with valid credentials

  Scenario: a) Place an order for a chosen product
    When I add the product "Sauce Labs Backpack" to the cart
    And I open the cart
    And I proceed to checkout with:
      | firstName | lastName | postalCode |
      | Jan       | Kowalski | 80-000     |
    And I complete the order
    Then I should see the order confirmation

  Scenario: b) Remove a chosen product from the cart
    When I add the product "Sauce Labs Bike Light" to the cart
    And I open the cart
    And I remove the product "Sauce Labs Bike Light" from the cart
    Then the cart should be empty