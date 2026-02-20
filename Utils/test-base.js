const {test: base}=require('@playwright/test')

export const customtest=base.extend(
    {
        datafixture:  {  
username: "murali@rahulshettyacademy.com",
password: "mURALI@rAHUL1",
product: "iphone 13 pro",
creditcardnumber: "4111111111111111",
cvvnumber: "123",
nameoncard: "Murali Kumar",
couponcode: "rahulshettyacademy",
selectdatevalue:"10",
selectmonthvalue:"05",
countryname:"India"
    }
    
}
)
