//Calculator describes an object containing named methods.
interface Calculator{
    add(a:number,b:number):number;
    sub(a:number,b:number):number;
    mul:(a:number,b:number)=>number;
}

let calc:Calculator={
    add:(a,b)=> a+b,
    sub:(a,b)=> a-b,
    mul:(a,b)=> a*b 
}

console.log(calc.add(6,8))
console.log(calc.sub(8,6))
console.log(calc.mul(6,8))
