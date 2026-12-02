import { defineConfig } from 'cypress';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';
import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor';
import { createEsbuildPlugin } from '@badeball/cypress-cucumber-preprocessor/esbuild';

export default defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    // Feature files are the specs: Cypress runs .feature files, not .ts files
    specPattern: 'cypress/e2e/**/*.feature',
    async setupNodeEvents(on, config) {
      // Registers Cucumber hooks (tag filtering, HTML report, etc.)
      await addCucumberPreprocessorPlugin(on, config);

      // Bundles .feature + .ts step definitions with esbuild (fast, TS out of the box)
      on(
        'file:preprocessor',
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        }),
      );

      return config;
    },
  },
  viewportWidth: 1280,
  viewportHeight: 800,
  defaultCommandTimeout: 8000,
  // Retry failed tests in CI (run mode) only, never while developing (open mode)
  retries: {
    runMode: 2,
    openMode: 0,
  },
  video: false,
  screenshotOnRunFailure: true,
});
