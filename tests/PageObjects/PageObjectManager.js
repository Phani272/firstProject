const { LoginPage } = require('./LoginPage'); //importing the LoginPage class
const { DashboardPage } = require('./DashboardPage'); //importing the DashboardPage class

class PageObjectManager 
{
    constructor(page)  //initializing the page
    {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
    }

    getLoginPage() //method to get the LoginPage object
    {
        return this.loginPage;
    }  
    getDashboardPage() //method to get the DashboardPage object
    {
        return this.dashboardPage;
    }
}
module.exports = { PageObjectManager };