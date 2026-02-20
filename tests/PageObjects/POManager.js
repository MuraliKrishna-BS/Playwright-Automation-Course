
const LoginPage=require('./LoginPage')
const HomePage=require('./HomePage');
const CartPage=require("./MyCartPage");
const PaymentPage=require("./PaymentPage");
const OrderConfirmationPage=require("./OrderConfirmationPage");
const YoursOrdersPage=require("./YoursOrdersPage");

module.exports = class POManager{
    constructor(page){
        this.page=page;
        this.LoginPage=new LoginPage(this.page);
        this.HomePage=new HomePage(this.page);
        this.CartPage=new CartPage(this.page);
        this.PaymentPage=new PaymentPage(this.page);
        this.OrderConfirmationPage=new OrderConfirmationPage(this.page);
        this.YoursOrdersPage=new YoursOrdersPage(this.page);
    }
    getLoginPage(){
        return this.LoginPage;
    }
    getHomePage(){
        return this.HomePage;
    }
    getCartPage(){
        return this.CartPage;
    }
    getPaymentPage(){
        return this.PaymentPage;
    }
    getOrderConfirmationPage(){
        return this.OrderConfirmationPage;
    }
    getYoursOrdersPage(){
        return this.YoursOrdersPage;
    }
}