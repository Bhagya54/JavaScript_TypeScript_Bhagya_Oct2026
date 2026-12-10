class person {
    #child1;
    #child2;
    constructor(parent,child1,child2){
        this.parent=parent
        this.#child1=child1
        this.#child2=child2
    }

    getChild1(){
        return this.#child1;
    }

    setChild1(childName){
        this.#child1=childName
    }

    getChild2(){
        return this.#child2;
    }

    setChild2(childName){
        this.#child2=childName
    }
}

let p=new person("Bhagay","Jaasritha","Chaitanya")
console.log(p.getChild1())
console.log(p.getChild2())

p.setChild1("Roshi")
p.setChild2("Sara")

console.log(p.getChild1())
console.log(p.getChild2())