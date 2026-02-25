import{test,expect} from '@playwright/test';
const POManager=require("./PageObjects/POManager");
//JSON->String ->JS object 
const Dataset=JSON.parse(JSON.stringify(require("../Utils/ETE_TestData.json")));

for(const data of Dataset){

test('Page Object-End to End Test ' + data.product, async ({ page }) => {
    //test Git123
    const poManager=new POManager(page);
    const loginPage = poManager.getLoginPage();
    const homePage = poManager.getHomePage();
    const cartPage = poManager.getCartPage();
    const paymentPage = poManager.getPaymentPage();
    const orderConfirmationPage = poManager.getOrderConfirmationPage();
    const yoursOrdersPage = poManager.getYoursOrdersPage();

    let product = data.product;
    await loginPage.goto();
    await loginPage.validlogin ( data.username, data.password);
    await homePage.searchProduct(data.product);
    await cartPage.clickCheckout(product);
    await paymentPage.Paymentdetails(data.creditcardnumber,data.cvvnumber,
    data.nameoncard,data.couponcode,data.selectdatevalue,data.selectmonthvalue,
    data.countryname)
    const ordernumber=await orderConfirmationPage.getOrderNumber();
    console.log("Order Number is :"+ordernumber);
    await homePage.clicktopOrderbtn();
    await yoursOrdersPage.searchOrderinOrderlist(ordernumber);
    })
}
