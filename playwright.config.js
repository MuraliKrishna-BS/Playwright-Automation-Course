// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
 timeout: 30 * 1000,
 expect: {
    timeout: 15000
  },
  
 // reporter: 'html',"allure-playwright",
 reporter: [['html', { open: 'never' }],["line"], 
            ['allure-playwright']],
            
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
      
    browserName: 'chromium',
    headless: false,
   screenshot: 'only-on-failure',
   // video: 'on',
    trace: 'on'
  },
});
 
