import{test,expect} from "@playwright/test";

let WebContext;

test.beforeAll("Setup Context with Local Storage", async({browser})=>
{   
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

     //Login Page
    const Email = page.locator("#userEmail");
    const Password = page.locator("#userPassword");
    const LoginBtn = page.locator("#login");
    // Login Page required Data
    const EmailValue="murali@rahulshettyacademy.com";
    const PasswordValue="mURALI@rAHUL1";
    // Fill Login Page Data
    await Email.fill(EmailValue);
    await Password.fill(PasswordValue);
    // Login to Application
    await LoginBtn.click();
    await page.waitForLoadState('networkidle');

    //save storage state into a file
    await context.storageState({path:"state.json"});
    WebContext= await browser.newContext({storageState:"state.json"});
}
);

test('E-Commerce ETE 1', async ()=>
{
    const page=await WebContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    console.log("1st Test - After Login Page Title:"+await page.title());
}
);
test('E-Commerce ETE 2', async ()=>
{
    const page=await WebContext.newPage();  
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.waitForLoadState('networkidle');
    await page.locator(".btn-custom[routerlink='/dashboard/myorders']").click();
    console.log("2nd Test - After Orders Page Title:"+await page.title());
}
);