module.exports = class OrderConfirmationPage{
    constructor(page){
        this.page=page;
        this.ConfirmMessage=this.page.locator(".hero-primary");
        this.OrderNo=page.locator(".em-spacer-1 label").nth(1);
    }
    async getOrderNumber(){
        const ordernumber=await this.OrderNo.textContent();
        const OrderNo=ordernumber.trim().split(" ")[1];
        return OrderNo;
    }
}