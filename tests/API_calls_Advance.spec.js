import{test,expect,request} from '@playwright/test';

test('API Calls Advance', async ({page})=>
{
    // API Calls
    //*****.css style calls will be aborted******/
    //page.route("**/*.css", route => route.abort()); 
    //***** images calls will be aborted******/
    //page.route("**/*.{jpg,jpeg}", route => route.abort());
    
    // API calls Request and Response logging
    page.on( "request", request => console.log("Request: "+request.url()));
    page.on( "response", response => console.log("Response: "+response.url()+"  "+response.status()));




    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

   // await page.pause();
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
    


});