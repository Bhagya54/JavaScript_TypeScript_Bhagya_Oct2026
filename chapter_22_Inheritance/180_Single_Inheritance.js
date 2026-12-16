class BasePage {
    constructor(pageName) {
        this.pageName = pageName;
    }

    open() {
        console.log("Opening the page:",this.pageName)
    }

    close() {
        console.log("Close the page:",this.pageName)
    }
}

class LoginPage extends BasePage {

}

const page = new LoginPage("LoginPage")
page.open();
page.close();