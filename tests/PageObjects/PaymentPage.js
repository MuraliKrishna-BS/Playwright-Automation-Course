module.exports = class PaymentPage{
    constructor(page){
        this.page=page;
        this.creditcard=page.locator(".field input").nth(0);
        this.cvv=page.locator(".field input").nth(1);
        this.NameOnCard=page.locator(".field input").nth(2);
        this.ApplyCoupon=page.locator(".field input").nth(3);
        this.ApplyCouponBtn=page.locator("button[type='submit']");
        this.coupon = page.locator("p.ng-star-inserted")
        this.selectdate=page.locator("select.ddl").nth(0);
        this.selectmonth=page.locator("select.ddl").nth(1);
        this.CountrySelectBox=page.locator("input[placeholder='Select Country']");
        this.Countryslect=page.locator(".ta-results");
        this.SelectCountryDropDown=this.Countryslect.locator("button");
        this.PlaceOrderBtn=page.locator(".action__submit");
    }

    async Paymentdetails(creditcardnumber,cvvnumber,nameoncard,couponcode,selectdatevalue,selectmonthvalue,countryname){
        await this.creditcard.fill(creditcardnumber);
        await this.selectdate.selectOption(selectdatevalue);
        await this.selectmonth.selectOption(selectmonthvalue);
        await this.cvv.fill(cvvnumber);
        await this.NameOnCard.fill(nameoncard);
        await this.ApplyCoupon.fill(couponcode);
        await this.ApplyCouponBtn.click();
        await this.coupon.waitFor();
        await this.CountrySelectBox.pressSequentially(countryname,{delay:100});
        
        await this.Countryslect.waitFor();
        console.log("Country Options are :"+await this.SelectCountryDropDown.allTextContents()); 
    for(let i=0;i<await this.SelectCountryDropDown.count();++i){
        console.log( await this.SelectCountryDropDown.nth(i).innerText());
        if((await this.SelectCountryDropDown.nth(i).innerText()).trim()==="India"){
            // Click on Add to Cart button
            await this.SelectCountryDropDown.nth(i).click();
            break;
        }

    }
    await this.PlaceOrderBtn.click();
    await this.page.waitForLoadState('networkidle');

    }
}