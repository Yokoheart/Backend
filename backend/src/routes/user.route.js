import { Router } from "express";
import { loginUser, registerUser } from "../controller/user.controller.js";
const router = Router();

//http://localhost:4000/api/v1/users/register
router.route("/register").post(registerUser);
router.route("/login").post(loginUser);

export default router;
