function apiCall(name) {
    return new Promise(function (resolve, reject) {
        setTimeout(() => {
            resolve(name)
        }, 2000);
    })
}

async function sequentialTest() {

    let startTime=Date.now();
    console.log("Starting tests - Time:",new Date().toLocaleTimeString())
    let r1 = await apiCall("Login");
    console.log("Step 1:",r1)
    let r2 = await apiCall("Dashboard");
    console.log("Step 2:",r2)
    let r3 = await apiCall("Report");
    console.log("Step 3:",r3)
    let endTime=Date.now();
    console.log("Ending tests - Time:",new Date().toLocaleTimeString())
    console.log("Time Taken:",(endTime-startTime)/1000,"seconds")

        
}

sequentialTest()

/*
new Date().toLocaleTimeString() → returns a string - human readable - Ex: "9:03:25 PM"
Date.now() → returns a number(The number of milliseconds elapsed since January 1, 1970 UTC (Unix Epoch)) - only for calculating elapsed time
*/