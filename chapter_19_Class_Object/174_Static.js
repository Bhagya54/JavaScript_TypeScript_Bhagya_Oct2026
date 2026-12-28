class Student {
    static courseName = "playwright with JS/TS";
    static instructor = "bhagya"

    constructor(sName, sAge, sPhno) {
        this.sName = sName
        this.sAge = sAge
        this.sPhno = sPhno
    }

    static display() {
        console.log("Instructor is:", this.instructor)
        console.log("Course Name is:", this.courseName)
        
        //non-static values cannot be accessed inside a static method
        console.log("Name is:", this.sName)
    }
}

const s1 = new Student("Yashwi", 23, "8080809")
const s2 = new Student("Sarat", 29, "89898988")
//non-static features will be different for different objects
console.log(s1.sName)
console.log(s2.sName)

//static features will be same for all objects
console.log(Student.instructor)

//calling a static method
Student.display()