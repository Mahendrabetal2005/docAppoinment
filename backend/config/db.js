import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
const MONGO_URL=process.env.MONGO_URL;

const dbConnect=()=>{
    try{
        mongoose.connect(MONGO_URL);
        console.log("mongodb connected ");

    }catch(e){
        console.log(`Mongodb connection error ${e}`)
    }
}

export default dbConnect;