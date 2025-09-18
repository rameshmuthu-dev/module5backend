const express = require("express");
const {registerAPI,loginApi, getCurrentUser,updateProfile,updatePassword}= require("../controller/UserController");
const authMiddleware = require("../middleware/authMiddleware");

const userRouter = express.Router();
//public links
userRouter.post("/register",registerAPI );
userRouter.post("/login",loginApi);

//private links
userRouter.get("/me",authMiddleware, getCurrentUser);
userRouter.put("/profile",authMiddleware, updateProfile);
userRouter.put("/password",authMiddleware, updatePassword);

module.exports = userRouter ;