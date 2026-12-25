function wrapResponse<T>(code:number,responseData:T):{statusCode:number,data:T}{
    return {statusCode:code,data:responseData}
}

let userResponse=wrapResponse(200,"admin")
console.log(userResponse)

let flagResponse=wrapResponse(200,true)
console.log(flagResponse)

let locResponse=wrapResponse(200,{loc:"hyderabad",state:"telangana"})
console.log(locResponse)