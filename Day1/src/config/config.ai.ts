import 'dotenv/config';
type config={
   readonly MISTRAL_API_KEY:string,
    readonly GOOGLE_API_KEY:string,
   readonly COHERE_API_KEY:string,
}

function getenv(key:string):string{
    const value = process.env[key];
    if(!value){
        throw new Error ("env not find ")
    }
    return value ;
}


const CONFIG:config={
    MISTRAL_API_KEY:getenv("MISTRAL_API_KEY"),
    GOOGLE_API_KEY:getenv("GOOGLE_API_KEY"),
    COHERE_API_KEY:getenv("COHERE_API_KEY"),
}

export default CONFIG