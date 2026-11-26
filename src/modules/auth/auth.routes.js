import express from "express";
import { register, login, logout, getMe } from "./auth.controller.js";
import authenticate from "../../middleware/authenticate.js";
import rateLimit from "../../middleware/rateLimit.js";

const router = express.Router();
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20, message: "Too many auth attempts, please try again later" });

router.post("/register", authLimiter, register);
router.post("/login", authLimiter, login);
router.post("/logout", authenticate, logout);
router.get("/me", authenticate, getMe);

export default router;
