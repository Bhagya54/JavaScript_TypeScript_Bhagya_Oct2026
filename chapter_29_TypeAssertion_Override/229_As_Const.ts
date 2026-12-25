const student = {
    name: "Ramesh",
    age: 25
} as const


// student.name = "Suresh"; // Error
// student.age = 30;        // Error

console.log(student);

const colors = ["Red", "Green", "Blue"] as const;

//colors[0] = "Yellow"; // Error
//colors.push("Black"); // Error