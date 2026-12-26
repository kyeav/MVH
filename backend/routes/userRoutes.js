import express from "express";
import {
  registerUser,
  loginUser,
  loginAdmin,
} from "../controllers/userController.js";

const userRouter = express.Router();

// post method to send in details, get name, email, password of user that wants to register
userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/admin/login", loginAdmin);

export default userRouter;
