//In the class I don't know which type of data I am going to send
//I will create the variable(identifier) with Generic Data Type
class TestDataStorage<T> {
    private items: T[] = []

    add(item: T) {
        this.items.push(item)
    }

    getAll(): T[] {
        return this.items
    }

    getFirst(): T {
        return this.items[0]!
    }

    count():number{
        return this.items.length;
    }

}

let statusCodeStore=new TestDataStorage<number>
statusCodeStore.add(201);
statusCodeStore.add(400);
statusCodeStore.add(501);
console.log("Status Codes:",statusCodeStore.getAll())
console.log("First Status Code:",statusCodeStore.getFirst())
console.log("Status Code Count:",statusCodeStore.count())


let testNameStore=new TestDataStorage<string>
testNameStore.add("Login Test");
testNameStore.add("Checkout Test");
console.log("Test Names:",testNameStore.getAll())
console.log("First Test:",testNameStore.getFirst())
console.log("Test Count:",testNameStore.count())
