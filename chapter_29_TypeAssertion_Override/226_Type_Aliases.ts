type Status='Pending'|'Completed'|'Failed'
let orderStatus:Status;
orderStatus='Completed';
//orderStatus='Running';//Error - Type '"Running"' is not assignable to type 'Status'


type Customer = {
    firstName: string;
    lastName: string;
    postalCode: string;
  };

const cust:Customer={
    firstName:"Raji",
    lastName:"kanna",
    postalCode:"122323"
}  

console.log(cust.firstName)

//function type
type Add=(a:number,b:number)=>number

const add:Add=(a,b)=>a+b
console.log(add(12,4))

type UserData=[string,number]
let ud:UserData=["sss",1212]