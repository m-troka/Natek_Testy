@api
Feature: JSONPlaceholder Posts & Comments

  Scenario: GET /posts returns 100 items
    When I request GET "/posts"
    Then the response status should be 200
    And the JSON array length should be 100

  Scenario: GET /comments returns 500 items
    When I request GET "/comments"
    Then the response status should be 200
    And the JSON array length should be 500