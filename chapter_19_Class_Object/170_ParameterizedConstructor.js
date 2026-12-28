class Car{
    //CAB - Constructor,Attributes,Behaviour
    constructor(name){
        this.name=name
    }

    //attributes

    //behaviour
    drive(){
        console.log("Driving the car:",this.name)
    }
}

const tesla=new Car("tesla")
tesla.drive()
const i10=new Car("i10 grand")
i10.drive()