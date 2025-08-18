import validator from 'validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userModel from '../models/userModel.js';

export const registerUser = async (req, res) => {
	try {
		const { name, email, password } = req.body;

		if (!name || !email || !password) {
			return res.json({ success: false, message: "All fields are required" });
		}

		if(!validator.isEmail(email)){
			return res.json({ success: false, message: "Invalid email format" });
		}

		if (password.length < 8) {
			return res.json({ success: false, message: "Password must be at least 8 characters long" });
		}

		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		const userData = {
			name,
			email,
			password: hashedPassword
		}

		const user=new userModel(userData);
		await user.save(); 

		//generate token

		const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

		res.json({ success: true, token });
	} catch (error) {
		console.log(error);
		res.json({ success: false, message: error.message });
	}
};

export const loginUser=async(req,res)=>{

	const {email,password}=req.body;
	if(!email || !password){
		return res.json({ success: false, message: "All fields are required" });
	}

	const user=await userModel.findOne({email});

	if(!user){
		return res.json({ success: false, message: "User not found" });
	}

	//check password
	const isMatch=await bcrypt.compare(password,user.password);

	if(!isMatch){
		return res.json({ success: false, message: "Wrong password" });
	}

	//generate token
	const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'1h'});

	res.json({ success: true, token });
}