Feature: Student Registration Form Submission
  As an automation tester
  I want to fill in and submit the student registration form on demoqa.com
  So that I can verify the form captures and displays user details correctly

  Background:
    Given I navigate to the demoqa.com student registration form

  Scenario Outline: Submit registration form with multiple user details
    When I fill in the First Name field with "<firstName>"
    And I fill in the Last Name field with "<lastName>"
    And I fill in the Email field with "<email>"
    And I fill in the Mobile field with "<mobile>"
    And I select the gender "<gender>"
    And I submit the form
    Then the confirmation modal should be visible
    And the Student Name should display "<firstName>" and "<lastName>"
    And the Student Email should display "<email>"
    And the Mobile should display "<mobile>"

    Examples:
      | firstName | lastName | email                       | mobile     | gender |
      | Jane      | Doe      | automation-test1@tester.com | 1234567891 | Female |
      | John      | Chan     | automation-test2@tester.com | 9876543211 | Male   |
      | Sam       | Smith    | automation-test3@tester.com | 1337133713 | Other  |
