Feature: ErrorValidations
 
    # @Validation
    # Scenario: Validating error messages
    #     Given A login to Ecommerce2 Application with "Phani@gmail.com" and "Password@123"
    #     Then Verify the error message "Incorrect username/password." is displayed     

# This is the same scenario as above but implemented using Scenario Outline and Examples to test multiple sets of data.
    @Validation
    Scenario Outline: Validating error messages
        Given A login to Ecommerce2 Application with "<username>" and "<password>"
        Then Verify the error message "Incorrect username/password." is displayed   
        Examples:
            | username          | password       |
            | Phani@gmail.com | Password@123    |
            | Hello@gmail.com | Hello@123       |                    