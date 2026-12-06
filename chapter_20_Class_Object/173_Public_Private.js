class Credentials{
    #apiKey;// Private variables are not allowed to be used outside.
    user;

    constructor(user,key){
        this.user=user
        this.#apiKey=key
    }

    getAuth(){
        return "Bearer " + this.#apiKey
    }
}

let cred=new Credentials("admin","secret_key_123")
console.log(cred.user)
//console.log(cred.#apiKey)//Property '#apiKey' is not accessible outside class 'Credentials' because it has a private identifier.

const token=cred.getAuth();
console.log(token)