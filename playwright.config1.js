
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests_pageobject_framework/',
  timeout: 30 * 1000,
  //reporter:'html',

  expect: {
    timeout: 5000,     //assertions timeout 
  },
  projects: [
    {
      name: 'safari',
      use: {
        browserName: 'webkit',
        screenshot: 'off',
        trace: 'on',
        //trace: 'retain-on-failure',
        headless: false
      },
      name: 'chrome',
      use: {
        browserName: 'chromium',
        screenshot: 'on',
        trace: 'on',
        //trace: 'retain-on-failure',
        headless: false,
       // viewport : {width:720, height: 720},
       //  ...devices['iPhone 12 Pro Max'],
        ignoreHTTPSErrors : true,
        permissions : ['geolocation']

      },
    }
  ]
});

