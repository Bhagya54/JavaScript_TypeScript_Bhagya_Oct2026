class BasePage{
    protected baseURL:string;

    constructor(baseURL:string){
        this.baseURL=baseURL;
    }

    protected navigate(path:string){
        console.log("Navigated to:",this.baseURL+path)
    }
}

class LoginPage extends BasePage{
    login(user:string):void{
        this.navigate("/login")
        console.log("Enter",user,"in #username field")
        console.log("Click on #login-button")
    }
}

let page=new LoginPage("https://app.staging.com")
page.login("'admin'")