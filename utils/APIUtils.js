const { expect} = require('@playwright/test');
class APIUtils {


    constructor(APIContext,loginPayLoad){
        this.APIContext = APIContext;           //this refers to current class
        this.loginPayLoad = loginPayLoad;
    }
    async getToken(){
            const loginResponse = await this.APIContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
                {
                    data: this.loginPayLoad
                })
            expect(loginResponse.ok()).toBeTruthy();
            const loginResponseJson = await loginResponse.json();
            const token = loginResponseJson.token
            console.log(token)
            return token;
            
    }


    async createOrder(orderPayload){
            // New API to place order
            //orderResponse is an object

            let response = {};          //this is dummy javascript object initalized to which you can add properties
            response.token = await this.getToken();
            const orderResponse = await this.APIContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
                data: orderPayload,
                headers: {
                    'Authorization': response.token,
                    'Content-Type': 'application/json'
                },
            });
            console.log("OK--" + orderResponse.ok())
            const orderResponseJson = await orderResponse.json();
            const orderId = orderResponseJson.orders[0]
            response.orderId = orderId              //here we are adding properties to dummy javascript object
            return response             //return object now instead of orderId.. you can return multiple properties by doing this
    }
}

module.exports = {APIUtils};