abstract class BaseTest {
    protected testName: string;

    constructor(testName: string) {
        this.testName = testName;
    }

    abstract setup(): void;
    abstract execute(): void;
    abstract teardown(): void;
}

class UITest extends BaseTest {
    setup(): void {
        console.log("Setup : launch browser");
    }
    execute(): void {
        console.log("Execute : click button, fill forms: " + this.testName);
    }
    teardown(): void {
        console.log("Teardown : close browser")
    }
    loan():void{
        console.log("parent has a loan")
    }
}

//Cannot create an instance of an abstract class.
//let basetest=new BaseTest("UI Test")

//If the base class constructor requires parameters, then 
    // > either the caller must supply them, 
    // (or) 
    // > the derived class must supply them through super(...). 
//Otherwise TypeScript will report an error.
//let ui=new UITest(); //Error - Expected 1 arguments, but got 0

let uitest=new UITest("Login Test")
uitest.setup();
uitest.loan();
uitest.execute();
uitest.teardown();
