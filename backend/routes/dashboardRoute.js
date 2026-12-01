import express from "express";
import adminAuth from "../middleware/adminAuth.js";
import { getDashboardData } from "../controllers/dashboardController.js";

const dashboardRouter = express.Router();

dashboardRouter.get("/", adminAuth, getDashboardData);

export default dashboardRouter;