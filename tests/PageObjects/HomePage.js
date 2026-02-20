module.exports =class HomePage{
    constructor(page){
        this.page = page;
        this.searchbox=page.getByRole('textbox', { name: 'search' });
        this.addtocartbtn=page.locator("text= Add to Cart");//".w-10");
        this.productname=page.locator(".card-body b");
        this.searchbutton=page.locator("#sidebar b");
        this.cartbtn=page.locator("[routerlink*='cart']");
        this.Orderbtn=page.locator(".btn-custom[routerlink='/dashboard/myorders']");
    }

    async searchProduct(productname){
        
    await this.searchbox.fill(productname);
    await this.searchbutton.click();
    await this.page.waitForEvent('requestfinished');
    if(await this.productname.count()>0){
        // Look for the product and add to cart
        for(let i=0;i<await this.productname.count();++i){
            console.log("A", await this.productname.nth(i).innerText());
            console.log("B",await productname.toUpperCase());
            if(await this.productname.nth(i).innerText()===productname.toUpperCase()){
                // Click on Add to Cart button
                await this.addtocartbtn.nth(i).click();
                break;
            }
        }
    }
   
    console.log( await this.productname.allInnerTexts());
   await this.page.waitForLoadState('networkidle');
   await this.cartbtn.click();
    await this.page.waitForLoadState('networkidle');
}
async clicktopOrderbtn(){
    await this.Orderbtn.click();
    await this.page.waitForLoadState('networkidle');
}
}
//module.exports = HomePage;