function getString(name: string): string {
    return name
}

getString("Amit")
//getString(123) //Argument of type 'number' is not assignable to parameter of type 'string' - we cannot call with different datatype



//Using Generics
//<T> = "I'm introducing a type variable
function getResult<T>(val:T) {
    return val
}

console.log("Using Generics:",getResult<string>("Amit"))//Allowed
console.log("Using Generics:",getResult<number>(123))//Allowed