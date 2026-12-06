class Testcase {
    constructor(name, status, priority) {
        this.name = name
        this.status = status
        this.priority = priority
    }

    display() {
        console.log(this.name + " -> " + this.status + " -> " + this.priority)
    }
}

let loginTC = new Testcase("Login Test", "Pass", "P1")
loginTC.display();
let signupTC = new Testcase("Signup Test", "Fail", "P0")
signupTC.display();