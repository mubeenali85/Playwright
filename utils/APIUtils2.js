
class APIUtils2 {


    constructor(APIContext, loginPayload) {
        this.APIContext = APIContext
        this.loginPayload = loginPayload

    }

    async getTokens() {

        const loginResponse = await this.APIContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
            {
                data: this.loginPayload
            })
        const loginResponseJSON = await loginResponse.json()
        const token = loginResponseJSON.token
        console.log(token)
        return token;
    }

    async createOrder(orderPayload) {
        let response = {}
        response.token = await this.getTokens()
        const orderResponse = await this.APIContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                data: orderPayload,
                headers: {
                    'Authorization': response.token,
                    'Content-Type': 'application/json'
                }

            });
        const orderResponseJson = await orderResponse.json()
        console.log(orderResponse.ok())
        const orderId = await orderResponseJson.orders[0]
        response.orderId = orderId
        return response

    }

}
module.exports = { APIUtils2 }
