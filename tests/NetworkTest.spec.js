import{test,expect,request} from "@playwright/test";
const APIUtils= require("../Utils/APIUtils");

const LoginData={userEmail:"murali@rahulshettyacademy.com", userPassword:"mURALI@rAHUL1"};
const fakepayload={data:[],message:"No Orders"};

let loginresponse;

test.beforeAll("for API Setup",async()=>{

    const apicontext=await request.newContext();
   const APIUtils1= new APIUtils(apicontext,LoginData);
   loginresponse= await APIUtils1.getToken();
   
});
test("View the Orderlist by orwriting response",async({page})=>
    {
    await page.addInitScript(value =>{
    window.localStorage.setItem('token',value)
    },loginresponse.token);

    await page.goto("https://rahulshettyacademy.com/client");
    await page.pause();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/66290e54a86f8f74dccd2df3",
     async route =>{
        const response=await page.request.fetch(route.request());
        let body=fakepayload;
        route.fulfill(
            {
            response: body,
        
        });
    });
     
    await page.locator("button[routerlink*='myorders']").click();
    await expect(page.locator(".mt-4")).toHaveText(" You have No Orders to show at this time. Please Visit Back Us ");
   
    
});
