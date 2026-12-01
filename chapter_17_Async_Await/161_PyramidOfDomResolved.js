function openBrowser() {
    return Promise.resolve("Opened the Browser")
}

function goToLogin() {
    return Promise.resolve("Opened Login Page")
}

function enterCredentials() {
    return Promise.resolve("Entered Username and Password")
}

function clickLoginButton() {
    return Promise.reject("Unable to click the Login Button")
}

async function runE2E() {
    try {
        let msg1 = await openBrowser();
        console.log("Step 1:",msg1)
        let msg2 = await goToLogin();
        console.log("Step 2:",msg2)
        let msg3 = await enterCredentials();
        console.log("Step 3:",msg3)
        let msg4 = await clickLoginButton();
        console.log("Step 4:",msg4)
    }
    catch (error) {
        console.log("Error Caught:", error)
    }
}

runE2E()