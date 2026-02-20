module.exports=class APIUtils{

    constructor(apicontext,LoginData)
    {
        this.apicontext=apicontext;
        this.LoginData=LoginData;
      
    }

   async getToken(){

    let loginresponse={};
    
    console.log("Logindetails in gettoken metnod",this.LoginData);
        const LoginResponse=
            await this.apicontext.post(
                "https://rahulshettyacademy.com/api/ecom/auth/login",
                {
                    data:this.LoginData
                     
                }
        )
        const ResponseJson=await LoginResponse.json();
       const token=ResponseJson.token;
       loginresponse.token=token;
       console.log("Token value in token method", token);
        return loginresponse;
        
            }


    async createOrder(OrderData){

        let Orderresponse1={};
        const loginresponse1=await this.getToken();



const OrderResponse=
 await this.apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
{
data : OrderData,
headers:{
    'Authorization': loginresponse1.token,
    "Content-Type": "application/json"
    },

}
 )
const OrderResponseJson= await OrderResponse.json();
const OrderID=OrderResponseJson.orders[0];
Orderresponse1.orders=OrderID;
return Orderresponse1;

    }


}
//module.exports={APIUtils};