import{test,expect,request} from "@playwright/test";

//Login by using API
let token;
let OrderID;
const LoginData= {userEmail:"murali@rahulshettyacademy.com", userPassword:"mURALI@rAHUL1"};
const OrderData= {orders:[{country:"Argentina",productOrderedId:"6960eae1c941646b7a8b3ed3"}]}

test.beforeAll( async()=>
{
const apicontext=await request.newContext();


const LoginResponse=
    await apicontext.post(
        "https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data:LoginData
        }
)
expect((LoginResponse).ok()).toBeTruthy();

const ResponseJson=await LoginResponse.json();
token=ResponseJson.token;
 console.log("Token for Login API: ",token)

 //API order creation

 const OrderResponse=
 await apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
{
data : OrderData,
headers: {
    "authorization": token, 
    "content-type": "application/json"
    },

}
 )
const OrderResponseJson= await OrderResponse.json();

//console.log(OrderResponseJson);
OrderID=OrderResponseJson.orders[0];
}
);

test('Skip Pages: Login, HomePage, MyCartPage, GotoCartPage, Checkout Page ', async ({page})=>
{  
      
  
    await page.addInitScript(value=>{

        window.localStorage.setItem('token',value)
    },token);
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
   

   const Orderbtn=page.locator(".btn-custom[routerlink='/dashboard/myorders']");
     const OrdersTable=page.locator(".table-bordered tr th[scope='row']");

    await Orderbtn.click();
    await page.waitForLoadState('networkidle');
    console.log("Order Nos:"+await OrdersTable.allTextContents());
    
    console.log("OrderId from API Call",OrderID);
 for(let i=0;i<await OrdersTable.count();++i){
        console.log( await OrdersTable.nth(i).innerText());
       // if((await OrdersTable.nth(i).innerText()).trim()===OrderNovalue2){
         if((await OrdersTable.nth(i).innerText()).includes(OrderID)){
            // Click on Add to Cart button
           console.log("Order No matched in Orders Table:"+ await OrdersTable.nth(i).innerText());
            expect (await OrdersTable.nth(i).innerText()).toBe(OrderID);
           
            break;
        }
 expect((await OrdersTable.innerText()).includes(OrderID)).toBeTruthy();
        }

    
}
);
