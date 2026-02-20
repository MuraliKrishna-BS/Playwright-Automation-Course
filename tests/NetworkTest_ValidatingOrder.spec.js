import{test,expect,request} from '@playwright/test';
import { url } from 'node:inspector';
const APIUtils=require('../Utils/APIUtils');

const LoginData={userEmail:"murali@rahulshettyacademy.com", userPassword:"mURALI@rAHUL1"};

let loginresponse;
test.beforeAll("Login to Application", async ()=>
{
    const apicontext=await request.newContext();
   const APIUtils1= new APIUtils(apicontext,LoginData);
   loginresponse= await APIUtils1.getToken();
        }
    );


test('Order Verification', async ({page})=>
    {
        
    await page.addInitScript(value =>{
    window.localStorage.setItem('token',value)
    },loginresponse.token);

    await page.goto("https://rahulshettyacademy.com/client");
 await page.locator("button[routerlink*='myorders']").click();
 await page.waitForLoadState('networkidle');
 await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=698ed420cb5921dce07c81a3", 
async route =>route.continue(
    {
    url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=698ebc99cb5921dce07c2971"
})
);

 await page.locator("button:text('View')").first().click();
 await page.pause();
       


}
);