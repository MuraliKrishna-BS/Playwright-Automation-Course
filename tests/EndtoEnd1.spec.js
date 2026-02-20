import {test, expect} from '@playwright/test';

test('E-Commerce ETE 1', async ({page})=>
{
    page.goto("https://rahulshettyacademy.com/client/#/auth/login");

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
    // Checkout Page
    
    const creditcard=page.locator(".field input").nth(0);
    const cvv=page.locator(".field input").nth(1);
    const NameOnCard=page.locator(".field input").nth(2);
    const ApplyCoupon=page.locator(".field input").nth(3);
    const ApplyCouponBtn=page.locator("button[type='submit']");
    const selectdate=page.locator("select.ddl").nth(0);
    const selectmonth=page.locator("select.ddl").nth(1);
    const CountrySelectBox=page.locator("input[placeholder='Select Country']");
    
    
    //const CountryOption=page.locator("text=India");
    const Countryslect=page.locator(".ta-results");
    const SelectCountryDropDown=Countryslect.locator("button");
    const PlaceOrderBtn=page.locator(".action__submit");

    // Order Page
    const OrderNo=page.locator(".em-spacer-1 label").nth(1);
    const Orderbtn=page.locator(".btn-custom[routerlink='/dashboard/myorders']");
    const OrdersTable=page.locator(".table-bordered tr th[scope='row']");
    const coupon = page.locator("p.ng-star-inserted")

    await creditcard.fill("1234 1234 1234 1234");
    await selectdate.selectOption("10");
    await selectmonth.selectOption("05");
    await cvv.fill("MC123");
    await NameOnCard.fill("MURALI");
    await ApplyCoupon.fill("rahulshettyacademy");
    await ApplyCouponBtn.click();
    await coupon.waitFor();
    await CountrySelectBox.pressSequentially('Ind',{delay:100});
    await Countryslect.waitFor();

    console.log("Country Options are :"+await SelectCountryDropDown.allTextContents()); 
    
    for(let i=0;i<await SelectCountryDropDown.count();++i){
        console.log( await SelectCountryDropDown.nth(i).innerText());
        if((await SelectCountryDropDown.nth(i).innerText()).trim()==="India"){
            // Click on Add to Cart button
            await SelectCountryDropDown.nth(i).click();
            break;
        }
    }
    await PlaceOrderBtn.click();
    await page.waitForLoadState('networkidle');
    let OrderNovalue1=await OrderNo.textContent();
    console.log("Order No is :"+OrderNovalue1.trim());
    let OrderNovalue2=OrderNovalue1.trim().split(" ")[1];
   console.log(OrderNovalue2);
    await Orderbtn.click();
    await page.waitForSelector(".table-bordered tr th[scope='row']");
    
    console.log("Order Nos:"+await OrdersTable.allInnerTexts());

    
 for(let i=0;i<await OrdersTable.count();++i){
        console.log( await OrdersTable.nth(i).innerText());
        if((await OrdersTable.nth(i).innerText())===OrderNovalue2){
         //if((await OrdersTable.nth(i).innerText()).includes(OrderNovalue2)){
            // Click on Add to Cart button
           console.log("Order No matched in Orders Table:"+ await OrdersTable.nth(i).innerText());
            expect (await OrdersTable.nth(i).innerText()).toBe(OrderNovalue2);
           
            break;
        }
        else{
            console.log("Order No not matched in Orders Table:"+ await OrdersTable.nth(i).innerText());
        }
        expect((await OrdersTable.innerText()).includes(OrderNovalue2)).toBeTruthy();
    }
 
        }
   

);
