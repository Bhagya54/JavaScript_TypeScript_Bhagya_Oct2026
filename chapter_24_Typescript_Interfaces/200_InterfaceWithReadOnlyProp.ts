interface Point{
    readonly x:number;
    readonly y:number;
}

let point:Point={
    x:10,
    y:20
}

//Cannot assign to 'x' because it is a read-only property.
//point.x=100;

//Readonly Array
interface Data{
    readonly items:readonly string[]
}

let itemArray:Data={
    items:["ball","box","stencil"]
}

//Cannot assign to 'items' because it is a read-only property
//itemArray.items=["hello","hi","jjj"]

console.log("Item at index 0:",itemArray.items[0])
//Index signature in type 'readonly string[]' only permits reading
//itemArray.items[0]="bat"
console.log("Item at index 0:",itemArray.items[0])