import{test,expect,request} from '@playwright/test';
//import { Testclass } from './Testclass';
//import { Testclass } from './Testclass';
 const Testclass=require('./Testclass');

test("check for Class parameters", ()=>
    {
    
        console.log("test for test");
        
      let Testclass1= new Testclass();
       Testclass1.testconsole();

    }
);
