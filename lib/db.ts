import mongoose from "mongoose";


const Mongodburl = process.env.MONGODB_URL!;

if(!Mongodburl){
    throw new Error("Please define the Mongodburl environment variable insidev .env");
}

let cached = global.mongoose;

if(!cached){
    cached = global.mongoose ={
        connection: null, promise: null};
}

export async function connectToDatabase(){
    if(cached.connection){
        return cached.connection;
    }

    if(!cached.promise){
        const opts ={
            bufferCommands: true,
            maxPoolSize: 10,
        }
        cached.promise= mongoose.connect(Mongodburl, opts)
        .then(()=>mongoose.connection)
    }
    try{
        cached.connection = await cached.promise;
    } catch (error){
        cached.promise = null;
        throw error;
    }
    
return cached.connection;

}

