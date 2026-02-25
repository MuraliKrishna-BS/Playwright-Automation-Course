import{test,expect} from '@playwright/test';

test.describe.configure({mode: "parallel"});
test('Navigations', async ({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await page.goto("https://Google.com");
    await page.goBack();
    await page.goForward();
    await page.reload();

}
);

test("@Web Hidden Elements", async ({page})=>
{
    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');  
        expect(await page.locator("#displayed-text")).toBeVisible();
        await page.locator("#hide-textbox").click();
        expect(await page.locator("#displayed-text")).toBeHidden();
        await page.locator("#show-textbox").click();
        expect(await page.locator("#displayed-text")).toBeVisible();
}
);

test("Alert popups", async ({page})=>
{
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');  

    //page.on('dialog', dialog => dialog.accept()); 
    page.on('dialog', dialog1 => {
        let msg = dialog1.message();
        console.log("Alert message is: " + msg);
        dialog1.type("Playwright");
        page.locator("#result").waitFor();
        dialog1.accept("Playwright ");
    });
    await page.locator("button[onclick='jsAlert()']").click();
   await page.locator("button[onclick='jsConfirm()']").click();
    await page.locator("button[onclick='jsPrompt()']").click();
  
}
);

test("@Web Handle Frames", async({page})=>
{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
   // await page.pause();
    let frames=page.frameLocator("#courses-iframe");
    await frames.locator("text=All Access plan").nth(0).click();
    
}
);