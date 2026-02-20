import{test,expect} from '@playwright/test';

test("Visual Comparition", async ({ page }) => {

    await page.goto("https://www.rdu.com/travel-info/customer-service/");
    //await page.waitForLoadState("networkidle");
    //await page.waitForSelector(".ffResultList");

    expect(await page.screenshot()).toMatchSnapshot("rahulshettyacademy.png");

    expect(await page.screenshot({ fullPage: true })).toMatchSnapshot("rahulshettyacademyfullpage.png");

    expect(await page.locator(".button").screenshot()).toMatchSnapshot("Subscribe.png");

    
});