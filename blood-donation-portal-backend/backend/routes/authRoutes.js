import express from "express";
import { registerUser } from "../controllers/auth/registerController.js";
import { loginUser } from "../controllers/auth/loginController.js";
import { logoutUser } from "../controllers/auth/logoutController.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

export default router;
