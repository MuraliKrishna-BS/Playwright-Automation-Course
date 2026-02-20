import {expect, test} from '@playwright/test';

test('Sample Login Test', async ({page})=>
{

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    await page.locator("#userEmail").fill("murali@rahulshettyacademy.com");
    await page.locator("#userPassword").fill("mURALI@rAHUL1");
    await page.locator("#login").click();
    await page.waitForLoadState('networkidle');
    console.log(await page.locator(".card-body b").allTextContents());
}
);