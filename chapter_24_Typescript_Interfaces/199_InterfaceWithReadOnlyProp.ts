interface APIResponse{
    readonly statusCode:number;
    body:string;
    header?:object;
    duration?:number
}

// readOnly
// Readonly - can't modify the readonly

// ? - optional
let response: APIResponse = {
    statusCode: 200,
    body: '{"user": "admin"}'
};

console.log("Status:", response.statusCode);
console.log("Body:", response.body);
console.log("Headers:", response.header);

//Cannot assign to 'statusCode' because it is a read-only property.
//response.statusCode=400;

response.body = "hello";
console.log("Body:",response.body)
