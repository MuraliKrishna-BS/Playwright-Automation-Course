import{test,expect} from '@playwright/test';
import { customtest } from '../Utils/test-base';
const POManager=require("./PageObjects/POManager");

customtest("@Web1 End to End Test", async ({ page, datafixture}) =>
        {
    const poManager=new POManager(page);
    const loginPage = poManager.getLoginPage();
    const homePage = poManager.getHomePage();
    const cartPage = poManager.getCartPage();
    const paymentPage = poManager.getPaymentPage();
    const orderConfirmationPage = poManager.getOrderConfirmationPage();
    const yoursOrdersPage = poManager.getYoursOrdersPage();

    let product = datafixture.product;
    await loginPage.goto();
    await loginPage.validlogin ( datafixture.username, datafixture.password);
    await homePage.searchProduct(datafixture.product);
    await cartPage.clickCheckout(product);
    await paymentPage.Paymentdetails(datafixture.creditcardnumber,datafixture.cvvnumber,
    datafixture.nameoncard,datafixture.couponcode,datafixture.selectdatevalue,datafixture.selectmonthvalue,
    datafixture.countryname)
    const ordernumber=await orderConfirmationPage.getOrderNumber();
    console.log("Order Number is :"+ordernumber);
    await homePage.clicktopOrderbtn();
    await yoursOrdersPage.searchOrderinOrderlist(ordernumber);

        }
    )


