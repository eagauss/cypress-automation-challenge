# Cypress Automation Challenge

[![Cypress.io](https://img.shields.io/badge/tested%20with-Cypress-04C38E.svg)](https://github.com/cypress-io/cypress)
[![Cucumber](https://img.shields.io/badge/BDD-Cucumber-blue)](https://github.com/cucumber/cucumber-js)

This repository contains a test automation solution for a QA code challenge. The project uses Cypress and Cucumber to perform Behavior-Driven Development (BDD) tests on the student registration form located at demoqa.com.

The framework is designed to be scalable, maintainable, and integrated with a full CI/CD pipeline using GitHub Actions.

## ✨ Core Features

- **Framework**: Cypress v15+
- **Test Paradigm**: Behavior-Driven Development (BDD) using @badeball/cypress-cucumber-preprocessor
- **Design Pattern**: Page Object Model (POM) to ensure clean, reusable, and maintainable code
- **CI/CD Integration**: Fully automated testing pipeline using GitHub Actions, which runs on workflow dispatch or workflow call
- **Advanced Reporting**:
    - Generates a CTRF (Common Test Report Format) JSON report
    - Publishes a rich test summary directly on the GitHub Actions run page
    - Automatically captures and uploads screenshots for failed tests
- **Configuration Management**: Uses dotenv to manage environment variables, allowing for flexible configuration without hardcoding sensitive data
- **Data-Driven Testing**: Demonstrates data-driven capabilities using Cucumber's Scenario Outline and Examples table

## 🛠️ Prerequisites

Before you begin, ensure you have the following installed on your system:

- Node.js (v16 or later is recommended)
- npm (comes bundled with Node.js)

## 🚀 Local Setup and Installation

Follow these steps to get the project running on your local machine.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/eagauss/cypress-automation-challenge.git
   ```

2. **Navigate to the project directory:**
   ```bash
   cd cypress-automation-challenge
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Create an environment file:**
   Create a file named `.env` in the root of the project and add the following content. This file is used to store environment-specific variables.
   ```properties
   # Base URL for the application under test
   BASE_URL='https://demoqa.com'
   ```

## 🧪 Running the Tests

You can run the tests in two ways:

1. **Interactively with the Cypress Test Runner:**
   This is the best option for writing and debugging tests. It opens the Cypress UI, allowing you to see the tests run in real-time.
   ```bash
   npm run cy:open
   ```

2. **Headlessly in the Terminal:**
   This command runs all tests in a headless Chrome browser, just like in the CI pipeline. It's ideal for regression runs.
   ```bash
   npm run cy:run
   ```

## 📂 Project Structure

The project follows a standard and scalable structure to keep tests and supporting code organized.

```
/
├── .github/workflows/
│   └── cypress.yml           # GitHub Actions CI/CD pipeline definition
│
├── cypress/
│   ├── e2e/
│   │   └── fillForm.feature  # Gherkin feature file with test scenarios
│   ├── screenshots/          # Automatically saved screenshots of failed tests
│   ├── support/
│   │   ├── page_objects/     # Page Object Model files (basePage.js, formPage.js)
│   │   ├── step_definitions/ # Implementation of Gherkin steps
│   │   ├── commands.js       # Custom Cypress commands
│   │   └── e2e.js            # Global Cypress configuration
│   └── results/              # Test reports (ctrf-report.json)
│
├── .env                      # Local environment variables (created by you)
├── .gitignore                # Git ignore file
├── cypress.config.js         # Main Cypress configuration file
├── package.json              # Project dependencies and scripts
└── README.md                 # Project documentation
```

## ⚙️ CI/CD Pipeline (GitHub Actions)

The CI/CD pipeline is defined in `.github/workflows/cypress.yml` and provides a fully automated testing process.

**Workflow Trigger:**
- `workflow_dispatch`: Allows for manual triggering of the pipeline from the GitHub Actions tab

**Key Pipeline Steps:**

1. **Checkout Repository**: Clones the latest version of the code
2. **Create .env file**: Securely populates the .env file using GitHub secrets
3. **Run Cypress Tests**: Executes all tests headlessly using the `npm run cy:run` command. The `continue-on-error` flag ensures that subsequent steps run even if tests fail
4. **Upload Screenshots**: If any test fails, this step uploads the corresponding screenshots as a build artifact, making debugging easier
5. **Publish Test Summary**: Reads the generated `ctrf-report.json` and posts a clean, easy-to-read summary of the test results on the workflow run page

## 📊 Test Reporting

**CTRF Report:**
- Generated in `cypress/results/ctrf-report.json`
- Standard format for test results
- Includes build metadata (name, number, URL)

**GitHub Actions Summary:**
- Automatic test result publication
- Community report via Cobra Report
- Screenshot artifacts for failed tests

## 🔧 Configuration Highlights

- **Flake Detection**: Retry logic with up to 3 attempts
- **Viewport**: 1920x1080 resolution
- **Timeouts**: Optimized for reliability (20s default, 60s page load)
- **Error Handling**: Global uncaught exception handler
- **Experimental Features**: Memory management, CSP allow list, WebKit support

## 🎯 Test Coverage

Current implementation covers:
- Student registration form submission
- Multiple user profiles (Male, Female, Other)
- Form field validation (first name, last name, email, mobile, gender)
- Confirmation modal verification
- Data accuracy validation

## 🚀 Future Enhancements

- Negative test scenarios (invalid inputs, boundary testing)
- Additional form fields (date picker, dropdowns, file upload)
- Cross-browser testing
- Enhanced reporting with TMS integration (Jira, TestRail, Testiny, Azure Test Plans, etc.) for traceability

---

**Author:** [Emil Akhadov](https://github.com/eagauss)  
**Repository:** [github.com/eagauss/cypress-automation-challenge](https://github.com/eagauss/cypress-automation-challenge)
