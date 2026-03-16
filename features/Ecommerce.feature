Feature: Ecommerce validations

  @Regression 
  Scenario: Placing the order
    Given A login to Ecommerce Application with "phani0987@gmail.com" and "Iamking@000"
    When Add the item "Zara coat 3" to the cart
    Then Verify the item "Zara coat 3" is displayed in the cart
    When Enter valid details and place the order
    Then Verify the order is present in the order history page.