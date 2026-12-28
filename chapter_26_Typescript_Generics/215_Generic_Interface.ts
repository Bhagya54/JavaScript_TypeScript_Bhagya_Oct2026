interface APIResponse<T>{
    responseCode:number;
    responseData:T
}

function wrapResponse<T>(code:number,data:T):APIResponse<T>{
    return {
        responseCode:code,
        responseData:data
    }
}

let userResp = wrapResponse(200, "admin");
// ApiResponse<string>
console.log(userResp)

let flagResp = wrapResponse(201, true);
// ApiResponse<boolean>
console.log(flagResp)

let countResp = wrapResponse(206, 12);
// ApiResponse<number>
console.log(countResp)