import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import FormPage from '../page_objects/formPage'

Given('I navigate to the demoqa.com student registration form', function () {
  FormPage.navigate(FormPage.url);
});

When('I fill in the First Name field with {string}', function (firstName) {
  FormPage.getInputFirstName().type(firstName);
});

When('I fill in the Last Name field with {string}', function (lastName) {
  FormPage.getInputLastName().type(lastName);
});

When('I fill in the Email field with {string}', function (email) {
  FormPage.getInputEmail().type(email);
});

When('I fill in the Mobile field with {string}', function (mobile) {
  FormPage.getInputMobile().type(mobile);
});

When('I select the gender {string}', function (gender) {
  FormPage.getGenderRadio(gender).click();
});

When('I submit the form', function () {
  FormPage.getSubmitButton().click();
});

Then('the confirmation modal should be visible', function () {
  FormPage.getConfirmationModal().should('be.visible');
});

Then('the Student Name should display {string} and {string}', function (firstName, lastName) {
  FormPage.getConfirmationValue('Student Name').should('have.text', `${firstName} ${lastName}`);
});

Then('the Student Email should display {string}', function (email) {
  FormPage.getConfirmationValue('Student Email').should('have.text', email);
});

Then('the Mobile should display {string}', function (mobile) {
  FormPage.getConfirmationValue('Mobile').should('have.text', mobile);
});
