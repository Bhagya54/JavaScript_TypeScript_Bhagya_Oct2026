class Student {
    name!: string;
    setName() {
        this.name = "Ramesh";
    }
 
    displayName() {
        console.log(this.name);
    }
}

const s1=new Student()
s1.setName()
s1.displayName()