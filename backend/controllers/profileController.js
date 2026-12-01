import userModel from "../models/userModel.js";
import { v2 as cloudinary } from "cloudinary";

const getProfile = async (req, res) => {

  try {

    const userId = req.userId;

    const user = await userModel
      .findById(req.userId)
      .select("-password");

    res.json({
      success: true,
      user,
    });

  } catch (error) {

    res.json({
      success: false,
      message: error.message,
    });

  }

};

const updateProfile = async (req, res) => {

  try {

    const {
      name,
      email,
      phone,
      address,
      state,
      pincode,
    } = req.body;

    const updateData = {
      name,
      email,
      phone,
      address,
      state,
      pincode,
    };

    if (req.file) {

      const result = await cloudinary.uploader.upload(req.file.path, {
        resource_type: "image",
      });

      updateData.image = result.secure_url;

    }

    await userModel.findByIdAndUpdate(
      req.userId,
      updateData,
      { new: true }
    );

    res.json({
      success: true,
      message: "Profile Updated",
    });

  } catch (error) {

    console.log(error);

    res.json({
      success: false,
      message: error.message,
    });

  }

};

export { getProfile, updateProfile };