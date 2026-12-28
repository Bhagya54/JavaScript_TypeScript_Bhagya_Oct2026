//Primitive datatypes - string,number,boolean,undefined,null
let name: string = "Gopi"
let age: number = 23;
let pi: number = 3.14;
let distance_to_moon: number = 2321434343;
let isActive: boolean = true
let nullValue: null = null
let undefinedVal: undefined;

console.log("Hello: " + name)
console.log(undefinedVal)
console.log(isActive)

//Array
let numbers: number[] = [23, 45, 89]
let names: Array<string> = ["abc", "xyz"]

//any(better to avoid)
let anything: any = "hello";
anything = 12;
console.log(anything.toUpperCase());
// No compilation error.
// Runtime error: anything.toUpperCase is not a function


//unknown- safer than any
let unknownVal: unknown = "hello";
unknownVal = 12;
// console.log(unknownVal.toUpperCase());
// Compilation error: 'unknownVal' is of type 'unknown'.
if (typeof unknownVal === "string") {
    console.log(unknownVal.toUpperCase());
} else {
    console.log("Not a string");
}

