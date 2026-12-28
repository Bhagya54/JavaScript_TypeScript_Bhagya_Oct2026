interface Booking {
    firstname: string;
    lastname: string;
    totalprice: number;
    depositpaid: boolean;
}

let booking1:Partial<Booking>={
    firstname: "bhagya",
    lastname: "kudupudi",
}

let booking2:Pick<Booking,"totalprice" | "depositpaid">={
    totalprice: 1000,
    depositpaid: true,
}

let booking3:Omit<Booking,"depositpaid">={
    firstname: "sara",
    lastname: "lara",
    totalprice: 1000,
}
booking3.firstname="lisa"//allowed

let booking4:Readonly<Booking>={
    firstname: "sara",
    lastname: "lara",
    totalprice: 1000,
    depositpaid: false
}
//booking4.firstname="jjj"//Cannot assign to 'firstname' because it is a read-only property.

interface LoginData {
    username?: string;
    password?: string;
}

let login:Required<LoginData>={
    username: "hello",
    password: "hi"
}

const user:Record<number,string>={
    1:"raj",
    2:"gopi",
    3:"sara"
}

console.log(user[1])//raj
user[1]="hari"
console.log(user[1])//hari