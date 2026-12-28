interface APIResponse{
    body:string;
    header?:object;
    duration?:number
}

let res1:APIResponse={
    body:"hello"
}

let res2:APIResponse={
    body:"hello",
    header:{"Content-Type":"application/json"},
    duration:5000
}

console.log(res1.body)
console.log(res2.header)