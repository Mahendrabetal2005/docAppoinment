
import express from 'express';
import { addDoctore } from '../controllers/adminController';
import upload from '../middleware/multer';

const adminRoute=express.Router();


adminRoute.post("/add-docto",upload.single('image'),addDoctore)