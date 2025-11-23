import { defineConfig } from 'cypress'
require('dotenv').config()
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild');
const { GenerateCtrfReport } = require('cypress-ctrf-json-reporter')

async function setupNodeEvents(on, config) {
  await addCucumberPreprocessorPlugin(on, config);
  on(
    'file:preprocessor',
    createBundler({
      plugins: [createEsbuildPlugin(config)],
    }),
  );

  new GenerateCtrfReport({
    on,
    outputDir: 'cypress/results',
    outputFile: 'ctrf-report.json',
    minimal: true,
    buildName: process.env.BUILDNAME,
    buildNumber: process.env.BUILDNUMBER,
    buildUrl: process.env.BUILDURL,
  })

  return config;
}

module.exports = defineConfig({
  experimentalMemoryManagement: true,
  experimentalCspAllowList: true,
  trashAssetsBeforeRuns: true,
  includeShadowDom: true,
  experimentalSourceRewriting: true,
  experimentalWebKitSupport: true,
  retries: {
    experimentalStrategy: 'detect-flake-and-pass-on-threshold',
    experimentalOptions: { maxRetries: 3, passesRequired: 1 },
    openMode: false,
    runMode: true,
  },
  viewportWidth: 1920,
  viewportHeight: 1080,
  waitForAnimations: true,
  env: {
    ...process.env,
    TAGS: 'not @ignore',
  },
  e2e: {
    baseUrl: process.env.BASE_URL,
    defaultCommandTimeout: 20000,
    requestTimeout: 20000,
    pageLoadTimeout: 60000,
    responseTimeout: 45000,
    taskTimeout: 30000,
    specPattern: 'cypress/e2e/**/*.{feature,features}',
    slowTestThreshold: 30000,
    testIsolation: true,
    experimentalRunAllSpecs: true,
    experimentalSourceRewriting: true,
    experimentalWebKitSupport: true,
    setupNodeEvents,
  },
});
