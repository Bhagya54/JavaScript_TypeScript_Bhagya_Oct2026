function getFirstResult<T>(results: T[]) {
    return results[0]!//!- promises to TS compiler that value is not null/undefined
}

let firstStatusCode=getFirstResult<number>([200,301,403,201])
let firstTest=getFirstResult<string>(["Login Test","Add To Cart Test","Registration Test"])

console.log(firstTest,"->",firstStatusCode)