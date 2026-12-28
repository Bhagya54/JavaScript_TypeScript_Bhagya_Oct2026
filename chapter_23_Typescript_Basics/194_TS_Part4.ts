function sayHello(msg:string):void{
console.log(msg)
}
sayHello("How are you")

function throwError():never{
    throw new Error("something went wrong")
}
throwError()

function infiniteLoop():never{
    while(true){}
}
infiniteLoop()