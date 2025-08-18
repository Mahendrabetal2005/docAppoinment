
import express from 'express';
import { addDoctore, adminLogin, allDoctor } from '../controllers/adminController.js';
import upload from '../middleware/multer.js';
import { authAdmin } from '../middleware/authAdmin.js';
import { changeAvailability } from '../controllers/doctorController.js';

const adminRoute=express.Router();


adminRoute.post("/add-doctor",upload.single('image'),authAdmin,addDoctore)
adminRoute.post("/login",adminLogin)
adminRoute.get("/all-doctor",authAdmin,allDoctor)
adminRoute.post("/change-availability",changeAvailability)

export default adminRoute;