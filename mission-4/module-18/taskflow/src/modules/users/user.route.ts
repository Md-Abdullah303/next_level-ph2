import { Router } from "express";
import * as userController from "./user.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { createUserSchema } from "./user.validation";

export const userRouters = Router();

userRouters.post(
  "/",
  validateRequest(createUserSchema),
  userController.createUser,
);
userRouters.get("/", userController.getAllUsers);
userRouters.get("/:id", userController.getUserById);
userRouters.patch("/:id", userController.updateUser);
userRouters.delete("/:id", userController.deleteUser);
