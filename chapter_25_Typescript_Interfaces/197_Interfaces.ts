interface TestCase {
    id: number;
    name: string;
    status: string;
    duration: number
}

let test1:TestCase={
    id: 1,
    name: "Login with valid credentials",
    status: "PASS",
    duration: 1500
}

console.log("TC#"+test1.id+":Name->"+test1.name+",status->"+test1.status+",duration->"+test1.duration)

let test2: TestCase = {
    id: 2,
    name: "Login with invalid credentials",
    status: "Fail",
    duration: 4000
}


console.log("TC#"+test2.id+":Name->"+test2.name+",status->"+test2.status+",duration->"+test2.duration)

//Property 'duration' is missing in type '{ id: number; name: string; status: string; }' but required in type 'TestCase'.
// let test3: TestCase = {
//     id: 1,
//     name: "Login with valid credentials",
//     status: "PASS",
// };