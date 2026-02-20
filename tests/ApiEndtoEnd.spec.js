import {test, expect, request} from '@playwright/test';
const APIUtils= require("../Utils/APIUtils");

const LoginData={userEmail:"murali@rahulshettyacademy.com", userPassword:"mURALI@rAHUL1"};
const OrderData= {orders:[{country:"Argentina",productOrderedId:"6960eae1c941646b7a8b3ed3"}]};
let loginresponse,orderresponse;

test.beforeAll("for API Setup",async()=>{

    const apicontext=await request.newContext();
   const APIUtils1= new APIUtils(apicontext,LoginData);
   loginresponse= await APIUtils1.getToken();
   orderresponse= await APIUtils1.createOrder(OrderData);

});



test('E-Commerce ETE 1', async ({page})=>
{

   await page.addInitScript(value =>{
    window.localStorage.setItem('token',value)
    },loginresponse.token)
   
    // Order Page
    const Orderbtn=page.locator(".btn-custom[routerlink='/dashboard/myorders']");
    const OrdersTable=page.locator(".table-bordered tr th[scope='row']");
   // start of API order creation
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  // await page.pause();
    await Orderbtn.click();
    await page.waitForLoadState('networkidle');
    console.log("Order Nos:"+await OrdersTable.allTextContents());

 for(let i=0;i<await OrdersTable.count();++i){
        console.log( await OrdersTable.nth(i).innerText());
       // if((await OrdersTable.nth(i).innerText()).trim()===OrderNovalue2){
         if((await OrdersTable.nth(i).innerText()).includes(orderresponse.orders)){
            // Click on Add to Cart button
           console.log("Order No matched in Orders Table:"+ await OrdersTable.nth(i).innerText());
            expect (await OrdersTable.nth(i).innerText()).toBe(orderresponse.orders);
           
            break;
        }
 expect((await OrdersTable.innerText()).includes(orderresponse.orders)).toBeTruthy();
        }
   
}
);
