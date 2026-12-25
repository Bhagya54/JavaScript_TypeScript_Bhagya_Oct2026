class APIClient{
    public baseURL:string;
    private token:string;
    protected timeout:number;

    constructor(baseURL:string,token:string,timeout:number){
        this.baseURL=baseURL;
        this.token=token;
        this.timeout=timeout;
    }

    private getAuthHeader():string{
        return "Bearer " + this.token;
    }

    public sendRequest(path:string){
        console.log("GET: " + this.baseURL+path)
        console.log("Auth: " +this.getAuthHeader())
        console.log("Timeout: " +this.timeout)
    }
}

class UserAPIClient extends APIClient{
    getUsers():void{
        console.log("Fetching users (timeout: "+ this.timeout + "ms");
        console.log("URL: "+this.baseURL + "/users");

    }
}

let client=new APIClient("https://api.staging.com","key_secret_123",5000)
client.sendRequest("/health")