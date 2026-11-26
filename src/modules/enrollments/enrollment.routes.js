import express from "express";
import { enroll, getMine, getOne, cancel } from "./enrollment.controller.js";
import authenticate from "../../middleware/authenticate.js";
import authorize from "../../middleware/authorize.js";

const router = express.Router();
router.use(authenticate, authorize("student"));
router.post("/:courseId", enroll);
router.get("/my-courses", getMine);
router.get("/:courseId", getOne);
router.delete("/:courseId", cancel);
export default router;
