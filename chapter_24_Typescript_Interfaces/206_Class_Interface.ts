interface Executable {
    name: string;
    run(): void;
    getStatus(): string;
}

class TestCase implements Executable {
    name: string;
    constructor(name: string) {
        this.name = name
    }
    run(): void {
        console.log("Running the test:",this.name)
    }
    getStatus(): string {
        return "PASS";
    }

}

let tc1:Executable=new TestCase("Login with valid cred")
tc1.run()
console.log(tc1.getStatus())