class ICICI{
    #balance

    constructor(name,balance){
        this.name=name;
        this.#balance=balance
    }

    getBalance(){
        return this.#balance
    }

    setBalance(newBalance,isCashier){
        if(isCashier){
            this.#balance=newBalance;
        }
        else{
            console.log("Not Allowed")
        }
    }
}

const icici1=new ICICI("Hari",1000)
console.log(`Balance of ${icici1.name} is ${icici1.getBalance()}`)
icici1.setBalance(5000,false)
console.log(`Balance of ${icici1.name} is ${icici1.getBalance()}`)

const icici2=new ICICI("shobha",8000)
console.log(`Balance of ${icici2.name} is ${icici2.getBalance()}`)
icici2.setBalance(500000,true)
console.log(`Balance of ${icici2.name} is ${icici2.getBalance()}`)