import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import dbConnect from './config/db.js';
import connectCloudianry from './config/cloudinary.js';


const app=express();
const PORT=process.env.PORT;

dbConnect();
connectCloudianry();
//middleware

app.use(express.json());
app.use(cors());


//api endpoint

app.get("/",(req,res)=>{
    res.send("app is working");
})


app.listen(PORT,(err)=>{
    if (err) throw err;
    console.log(`server running on port ${PORT}`);
})