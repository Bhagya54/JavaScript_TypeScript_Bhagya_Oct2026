interface TestHook{
    (testName:string):void
}

let beforeHook:TestHook=(testName)=>console.log("[Before] Setting up: " + testName)
let afterHook:TestHook=(testName)=>console.log("[After] Tearing Down: " + testName)

interface Testcase{
    id:number;
    name:string;
    status:string;
    duration:number;
}

let tc1:Testcase={
    id: 123,
    name: "Login with valid credentials",
    status: "PASS",
    duration: 3000
}

beforeHook("Login Test")
console.log(`TC#${tc1.id}:${tc1.name}->${tc1.status}->${tc1.duration}`)
afterHook("Login Test")