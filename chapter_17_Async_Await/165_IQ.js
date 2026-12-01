async function getStatus() {
    let status = await Promise.resolve(200);
    console.log("Status code:", status);
    }
    
getStatus();

/*
Output:
Status code: 200
*/


async function testFlow() {
    try{
    let step1 = await Promise.resolve("Opened browser");
    console.log(step1);

    let step2 = await Promise.reject("Clicked login failed");
    console.log(step2);

    let step3 = await Promise.resolve("Verified dashboard");
    console.log(step3);
    }
    catch (error){
        console.log("Error occured :", error)
    }
}

testFlow();

/*
Opened browser
Error occured : Clicked login failed
*/