class BankAccount {
    #balance = 0;

    deposit(amount) {
        if (amount > 0) {
            this.#balance += amount
        }
    }

    getBalance() {
        return this.#balance;
    }
}

const b1 = new BankAccount();
b1.deposit(4000)
b1.deposit(1000)
console.log(b1.getBalance())
console.log(b1.#balance) // This will throw an error because #balance is private and cannot be accessed outside the class.