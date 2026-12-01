import express from "express";
import authUser from "../middleware/auth.js";
import upload from "../middleware/multer.js";
import {
  getProfile,
  updateProfile,
} from "../controllers/profileController.js";

const profileRouter = express.Router();

profileRouter.post(
  "/get",
  authUser,
  getProfile
);

profileRouter.post(
  "/update",
  authUser,
  upload.single("image"),
  updateProfile
);

export default profileRouter;