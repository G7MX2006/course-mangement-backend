import express from "express";
import { create, getAll, getOne, getMine, update, remove, updateStatus } from "./course.controller.js";
import authenticate from "../../middleware/authenticate.js";
import authorize from "../../middleware/authorize.js";

const router = express.Router();
router.get("/", getAll);
router.get("/my-courses", authenticate, authorize("instructor"), getMine);
router.post("/", authenticate, authorize("instructor"), create);
router.patch("/:id/status", authenticate, authorize("instructor"), updateStatus);
router.patch("/:id", authenticate, authorize("instructor"), update);
router.delete("/:id", authenticate, authorize("instructor"), remove);
router.get("/:id", getOne);
export default router;
