module.exports = class MyCartPage {

    constructor(page) {
        this.page = page;
        this.checkoutButton = page.locator('text=Checkout');   
        //this.isProductVisible = page.locator("h3:has-text('phone 13 pro')");     
    }
    async clickCheckout(product) {
       
        console.log("Product is :" + product);
         await this.page.locator("h3:has-text('" + product + "')").waitFor();
         await this.checkoutButton.click();
         await this.page.waitForLoadState('networkidle');
    }

}