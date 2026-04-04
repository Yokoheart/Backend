import { Router } from "express";
import { registerUser } from "../controller/user.controller.js";
const router = Router();

router.route("/register").post(registerUser);
//http://localhost:4000/api/v1/users/register

export default router;
