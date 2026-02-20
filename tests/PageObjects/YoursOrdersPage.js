import{expect} from '@playwright/test';

module.exports =class YoursOrdersPage{
    constructor(page){
        this.page=page;
        this.OrdersTable=page.locator(".table-bordered tr th[scope='row']");
    }

    async searchOrderinOrderlist(OrderNo){
        await this.page.waitForSelector(".table-bordered tr th[scope='row']");
    for(let i=0;i<await this.OrdersTable.count();++i){
console.log( "Inside For loop"+await this.OrdersTable.nth(i).innerText());
    if((await this.OrdersTable.nth(i).innerText())===OrderNo){
    console.log("Order No matched in Orders Table:"+ await this.OrdersTable.nth(i).innerText());
             expect (await this.OrdersTable.nth(i).innerText()).toBe(OrderNo);
                     break;
                }
               
}
 expect((await this.OrdersTable.allInnerTexts()).includes(OrderNo)).toBeTruthy();
    }
}

