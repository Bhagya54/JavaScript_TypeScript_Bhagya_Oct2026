enum Browser {
    Chrome = "chrome",
    Firefox = "firefox",
    Safari = "safari",
    Edge = "edge"
}

function launchBrowser(browser: Browser): void {
    switch (browser) {
        case Browser.Chrome:
            console.log("Launching Chromium(chrome) browser")
            break;
        case Browser.Firefox:
            console.log("Launching Gecko(firefox) browser")
            break;
        case Browser.Safari:
            console.log("Launching Webkit(safari) browser")
            break;
        case Browser.Edge:
            console.log("Launching Chromium(edge) browser")
            break;

    }
}

launchBrowser(Browser.Chrome)