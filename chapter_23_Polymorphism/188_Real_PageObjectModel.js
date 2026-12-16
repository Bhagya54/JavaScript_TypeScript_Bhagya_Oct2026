//https://bhagya554.github.io/QAKart/index.html

class BasePage{
    verify(){
        console.log("BasePage:Verifying base page")
    }
}

class LoginPage extends BasePage{
    verify(){
        console.log("LoginPage: username field exists");
        console.log("LoginPage: password field exists");
        console.log("LoginPage: login button is visible");
    }
}

class DashboardPage extends BasePage {
    verify() {
        console.log("DashboardPage: welcome message shown");
        console.log("DashboardPage: sidebar menu loaded");
    }
}

class CartPage extends BasePage {
    verify() {
        console.log("CartPage: cart items displayed");
        console.log("CartPage: total price is correct");
    }
}

const pages=[new LoginPage(),new DashboardPage(),new CartPage()]
pages.forEach((page)=>{
    page.verify();
})