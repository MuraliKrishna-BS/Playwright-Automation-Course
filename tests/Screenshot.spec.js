import{test,expect} from '@playwright/test';

test('screenshot: Page, Locator ', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    //*** Screen view */
    await page.screenshot({ path: 'screenshot.png', fullPage: false });
     //*** Full Screen view */
    await page.screenshot({ path: 'fullpage.png', fullPage: true })
    //*** Locator Screen view */
    await page.locator("#userEmail").screenshot({ path: 'locator.png' });

});