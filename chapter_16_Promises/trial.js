Promise.all([Promise.resolve("API Test Pass"), Promise.resolve("Web Test Pass")])
    .then(function (msg_Arr) {
        console.log(msg_Arr)
    })
    .catch(function (error) {
        console.log("Error:", error)
    })

Promise.allSettled([
    Promise.resolve("API 200"),
    Promise.reject("API 500"),
    Promise.resolve("API 201")
])    
.then(function (results){
    results.forEach((result,index)=>{
        const value = result.status==='fulfilled'?result.value:result.reason
        console.log(`Test# ${index+1} -> Status is ${result.status} -> value is ${value}`)
    })
})