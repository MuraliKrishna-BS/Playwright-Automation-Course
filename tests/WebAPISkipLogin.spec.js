import{test, expect, request} from '@playwright/test';
const APIUtils=require('../Utils/APIUtils');

const LoginData= {userEmail:"murali@rahulshettyacademy.com", userPassword:"mURALI@rAHUL1"};
let response;

test.beforeAll( async()=>
{

 const apicontext=await request.newContext();
 const APIUtils1=new APIUtils(apicontext,LoginData);
 response=await APIUtils1.getToken();

}
);

test("Login with API", async({page})=>
{
    await page.pause();
    console.log("token value from Test: ",response.token);
   
   await page.addInitScript(value=>{

     window.localStorage.setItem('token',value)
    },response.token);
   
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    
}) ;
