import{test,expect} from "@playwright/test";
let WebContext;
test.beforeAll("Context setup direct to payment page", async({browser})=>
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
    // Verify Home Page
     //await page.pause();
    //Home Page
    const searchbox=page.getByRole('textbox', { name: 'search' });
    const addtocartbtn=page.locator("text= Add to Cart");//".w-10");
    const productname=page.locator(".card-body b");
    const searchbutton=page.locator("#sidebar b");
    const cartbtn=page.locator("[routerlink*='cart']");
    //My Cart Page
    const Checkoutbtn=page.locator("text=Checkout");
    // Home Page required Data
    const productsearch="iphone 13 pro";
    // fill product in search box
   
    await searchbox.fill(productsearch);
    await searchbutton.click();
    await page.waitForEvent('requestfinished');
    if(await productname.count()>0){
        // Look for the product and add to cart
        for(let i=0;i<await productname.count();++i){
            console.log( await productname.nth(i).innerText());
            console.log(productsearch.toUpperCase());
            if(await productname.nth(i).innerText()===productsearch.toUpperCase()){
                // Click on Add to Cart button
                await addtocartbtn.nth(i).click();
                break;
            }
        }
    }
   
    console.log( await productname.allInnerTexts());

   await page.waitForLoadState('networkidle');
    // Go to Cart Page

    await cartbtn.click();
    await page.waitForLoadState('networkidle');
    const isProductVisible = page.locator("h3:has-text('phone 13 pro')");
    await isProductVisible.waitFor();
    const isVisible=await isProductVisible.isVisible();
   
 //await console.log("Is Product Visible in Cart: "+isProductVisible);
     expect(isVisible).toBeTruthy();
   
    await Checkoutbtn.click();

    await page.waitForLoadState('networkidle');

   await context.storageState({path:"state.json"});
    WebContext= await browser.newContext({storageState:"state.json"});
});


test('E-Commerce ETE 1', async ()=>
{
    const page=await WebContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/dashboard/order");
    await page.waitForLoadState('networkidle');
    await page.pause();
    console.log("1st Test - After Login Page Title:"+await page.title());

}
);