import express from "express";
import { create, getAll, getOne, update, remove, complete } from "./lesson.controller.js";
import authenticate from "../../middleware/authenticate.js";
import authorize from "../../middleware/authorize.js";

const router = express.Router();
router.post("/", authenticate, authorize("instructor"), create);
router.get("/course/:courseId", authenticate, authorize("student", "instructor"), getAll);
router.patch("/:id/complete", authenticate, authorize("student"), complete);
router.get("/:id", authenticate, authorize("student", "instructor"), getOne);
router.patch("/:id", authenticate, authorize("instructor"), update);
router.delete("/:id", authenticate, authorize("instructor"), remove);
export default router;
