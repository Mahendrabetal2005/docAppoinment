import express from 'express';
import { listDoctors } from '../controllers/doctorController.js';

const doctorRoute = express.Router();

doctorRoute.get("/list",listDoctors)

export default doctorRoute;