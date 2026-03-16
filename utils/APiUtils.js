class APiUtils {                            // API Utility Class
    constructor(apiContext, loginPayLoad)  // Constructor to initialize API context and login payload
    {
        this.apiContext = apiContext;       // Playwright API Context
        this.loginPayLoad = loginPayLoad;   // login payload
    }
 
    async getToken() {                      // Method to get authentication token
        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", { data: this.loginPayLoad}); // POST request to login API
        const loginResponseJson = await loginResponse.json(); // Parsing response to JSON
        const token = loginResponseJson.token; // Extracting token from response
        console.log(token);         // Logging the token
        return token;               // Returning the token
    }
 
    async createOrder(orderPayLoad) {             // Method to create an order
        let response = {};                 // Response object to hold token and orderId 
        response.token = await this.getToken();     // Getting the authentication token
        const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", {
            data: orderPayLoad,
            headers: {
                'Authorization': response.token,
                'Content-Type': 'application/json'
            }
        }); // POST request to create order API
 
        const orderResponseJson = await orderResponse.json(); // Parsing response to JSON
        console.log(orderResponseJson);//
        const orderId = orderResponseJson.orders[0]; // Extracting orderId from response
        response.orderId = orderId; // Storing orderId in response object
 
        return response; // Returning the response object containing token and orderId
    }
}
 
module.exports = { APiUtils };                   // Exporting the APiUtils class