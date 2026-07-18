
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests_pageobject_framework/',
  timeout: 30*1000,
  retries: 0,
  //reporter:'html',

  expect: {
    timeout: 5000,     //assertions timeout 
  },
  use: {
    browserName:'chromium',
    screenshot:'on',
    trace: 'on',
    //trace: 'retain-on-failure',
    headless: true
  },

});

