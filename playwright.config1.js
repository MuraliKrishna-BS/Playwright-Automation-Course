// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries: 1,
  //workers: 1,
 timeout: 30 * 1000,
 expect: {
    timeout: 15000
  },
  
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  projects: [
    {
      name: 'TestChrom',
      use:{

    browserName: 'chromium',
    headless: false,
   screenshot: 'only-on-failure',
   //...devices['Galaxy S9+'],
   viewport: { width: 1200, height: 720 },
   ignoreHTTPSErrors: true,// ignore SSLSecurity errors
   permissions: ['geolocation'],// grant permissions to the browser context
   // video: 'on',
    trace: 'on'
      }

    },

    {
     name: 'TestFirefox',
    use: {
    browserName: 'firefox',
    headless: false,
   screenshot: 'only-on-failure',
   // video: 'on',
    //trace: 'on'
  }
    }
  ],
});
 
