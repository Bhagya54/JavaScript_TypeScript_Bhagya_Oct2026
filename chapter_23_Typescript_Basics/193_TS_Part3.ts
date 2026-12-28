let unknownVal: unknown = "hello"
if (typeof unknownVal === "string") {
    console.log(unknownVal.length)
}

function greet(name: string): string {
    return `Hello ${name}`
}
console.log(greet('bhagya'))

//arrow fn
let mul=(a:number,b:number)=>a*b
console.log(mul(10,3))

//object notation
let user:{name:string,age:number}={name:"bhagya",age:23}
console.log(user.name)