import mongoose from "mongoose";
import UserModel from "../Model/UserModel.js";

export const fetchUser = async (req, res) => {
  try {
    const users = await UserModel.find();
    if (users.length === 0) {
      return res.status(404).json({
        message: "No User Found",
      });
    }
    res.status(200).json({
      message: "User Fetched successFully",
      data: users,
    });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const create = async (req, res) => {
  try {
    const userData = new UserModel(req.body);
    const { email } = userData;
    const userExist = await UserModel.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "User With Email already Exist" });
    }
    const savedUser = await userData.save();
    res.status(200).json({
      message: "Data Added",
      data: savedUser,
    });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const UpdateUser = async (req, res) => {
  try {
    const { id } = req.params;
    // console.log(name);

    // ✅ Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid User ID" });
    }

    const userExist = await UserModel.findById(id);

    if (!userExist) {
      return res.status(404).json({ message: "User Not Found" });
    }

    const updatedUser = await UserModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    res.status(200).json({
      message: "Updated Data",
      data: updatedUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    // console.log(name);

    // ✅ Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid User ID" });
    }

    const userExist = await UserModel.findById(id);

    if (!userExist) {
      return res.status(404).json({ message: "User Not Found" });
    }

    await UserModel.findOneAndDelete(id, { new: true });

    res.status(200).json({
      message: "Data Has Been Deleted",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};
