import validator from 'validator';
import bcrypt from 'bcrypt'
// import { v2 as cloudinary } from 'cloudinary';
import doctorModel from '../models/doctorModel.js'

export const addDoctore=async(req,res)=>{

    try{
        const {name,email,password,speciality,degree,experience,about,fees,address}=req.body;
        // const imageFile=req.file;


        if(!name || !email || !password || !speciality || !degree || !experience|| !about|| !fees|| !address){
            return res.json({sucess:false, message:"missing details"});
        }
        
        //validate email
        if(!validator.isEmail(email)){
            return res.json({success:false, message:"invalid email"});
        }

        //validate password
        if(password.length<8){
            return res.json({success:false, message:"please enter a strong password"});
        }

        //hash password
        const salt= await bcrypt.genSalt(10);
        const hashedPassword=await bcrypt.hash(password,salt)

        //upload file to cloudinary
        // const imageUpload=await cloudinary.uploader.upload(imageFile.path,{resource_type:"image"})

        // const imageUrl=imageUpload.secure_url


        const doctorData={
            name,
            email,
            // image:imageUrl,
            password:hashedPassword,
            speciality,
            degree,
            experience,
            about,
            fees,
            available:true,
            address:JSON.parse(address),
            date:Date.now()
        }

        const newDoctor=new doctorModel(doctorData);

        await newDoctor.save()

        res.json({success:true, message:"doctor added"})
    }catch(e){
        console.log(e);
        
    }
}
