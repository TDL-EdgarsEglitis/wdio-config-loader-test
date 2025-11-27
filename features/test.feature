Feature: WDIO Config Loader Test

  Scenario: Loader Test

    Given I am testing WDIO
    When I use config file inheritance
    Then the config file should be loaded only once