let responseCodes:number[]=[200,201,400,500,204,404]
function getFailedCodes(statusCodes:number[]):number[]{
    return statusCodes.filter(statusCode=>statusCode>=400)
}

console.log("All Codes",responseCodes)
console.log("Failed Codes",getFailedCodes(responseCodes))