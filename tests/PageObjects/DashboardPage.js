class DashboardPage 
{
    constructor(page)  //initializing the page and locators
    {
        this.page = page;
        this.productTitles = page.locator(".card-body b"); //locator for product titles
        this.products = page.locator(".card-body"); //locator for products
        this.cartButton = page.locator("[routerlink*='cart']"); //locator for cart button
    }

async searchProduct(productName) //method to search and add product to cart
{
    const titles = await this.productTitles.allTextContents(); //grabbing all the titles of the products
    const count = await this.products.count(); //count of the products
    for(let i=0;i<count;i++) ///iterating through all the products
    {
        if(await this.products.nth(i).locator("b").textContent() === productName) //checking the product name and matching with the required product
        {
            await this.products.nth(i).locator("text= Add To Cart").click(); //clicking on add to cart button in the particular product.
            break;
        }
    }
}
async goToCart() //method to navigate to cart
{
    await this.cartButton.click(); //clicking on the cart button
}
}

module.exports = { DashboardPage };