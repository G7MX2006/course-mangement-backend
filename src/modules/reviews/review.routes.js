import express from "express";
import { create, getByCourse, update, remove } from "./review.controller.js";
import authenticate from "../../middleware/authenticate.js";
import authorize from "../../middleware/authorize.js";

const router = express.Router();
router.get("/course/:courseId", getByCourse);
router.post("/", authenticate, authorize("student"), create);
router.patch("/:id", authenticate, authorize("student"), update);
router.delete("/:id", authenticate, remove);
export default router;
