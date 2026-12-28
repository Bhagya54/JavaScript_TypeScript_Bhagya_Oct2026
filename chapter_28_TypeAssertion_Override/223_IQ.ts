class Father {
    home(): void {
        console.log("Parent:2BHK");
    }
}

class Rishi extends Father {
    override home(): void {
        super.home()
        console.log("Child:3BHK");
    }
}

let rishi = new Rishi();
let parent = new Father();
rishi.home();

parent.home();