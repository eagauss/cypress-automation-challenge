import BasePage from "./basePage";

export class FormPage extends BasePage {
    static url = "/automation-practice-form";

    static getInputFirstName() {
        return cy.get('#firstName');
    }

    static getInputLastName() {
        return cy.get('#lastName');
    }

    static getInputEmail() {
        return cy.get('#userEmail');
    }

    static getGenderRadio(gender) {
        return cy.get('#genterWrapper').contains('label', gender);
    }

    static getInputMobile() {
        return cy.get('#userNumber');
    }

    static getSubmitButton() {
        return cy.get('#submit').scrollIntoView();
    }

    static getConfirmationModal() {
        return cy.get('.modal-content');
    }

    static getConfirmationValue(label) {
        return cy.get('td').contains(label).next('td');
    }
}

export default FormPage;
