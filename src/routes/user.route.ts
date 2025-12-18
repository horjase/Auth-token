import express from "express";
import {
  getAllUsers,
  getUserById,
  login,
  register,
  updateProfile,
  updatePassword,
  deleteUser
} from "../controllers/user.controller";

import { protectGuard, roleGuard } from "../middlewares/auth.middlewares";

const userRouter = express.Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.get("/get-user/:id", protectGuard, getUserById);
userRouter.get("/get-all-users", protectGuard, roleGuard(["admin"]), getAllUsers);
userRouter.put("/update-profile/:id", protectGuard, updateProfile);
userRouter.put("/update-password/:id", protectGuard, updatePassword);
userRouter.delete("/delete-user/:id", protectGuard, roleGuard(["admin"]), deleteUser);

export default userRouter;
