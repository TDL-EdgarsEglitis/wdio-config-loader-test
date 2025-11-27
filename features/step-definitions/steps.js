import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect, $ } from '@wdio/globals'

Given(/^I am testing WDIO$/, async () => {
    console.log("first step");
});

When(/^I use config file inheritance$/, async () => {
    console.log("second step");
});

Then(/^the config file should be loaded only once$/, async () => {
    console.log("third step");
});