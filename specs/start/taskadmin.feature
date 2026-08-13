Feature: Task Administration
  As a user
  I want to create and list tasks
  So that I can manage my tasks

  Scenario: Create a task
    Given I am on the task administration page
    When I create a task with title "Buy groceries"
    Then the task is saved successfully

  Scenario: List tasks
    Given I have created a task with title "Buy groceries"
    When I view the list of tasks
    Then I see the task titled "Buy groceries" in the list
