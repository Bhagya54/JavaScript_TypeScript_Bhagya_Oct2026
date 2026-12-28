//readonly - I will be initialized only once either at declaration or in constructor
class PlaywrightConfig{
    readonly baseURL:string;
    readonly timeout:number;
    readonly retries:number;

    constructor(baseURL:string,timeout:number,retries:number){
        this.baseURL=baseURL;
        this.retries=retries;
        this.timeout=timeout;
    }

    showConfig():void{
        console.log("URL: " +this.baseURL)
        console.log("Timeout: " +this.timeout + "ms")
        console.log("Retries: " +this.retries)
    }
}

const config=new PlaywrightConfig("https://staging.app.com",3000,2)
config.showConfig()

//Error:Cannot assign to 'baseURL' because it is a read-only property.
//config.baseURL="https://hello.com"