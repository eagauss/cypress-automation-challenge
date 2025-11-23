export class BasePage {
  static navigate(path) {
        return cy.visit(path);
    }
}

export default BasePage
