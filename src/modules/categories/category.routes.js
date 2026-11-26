import express from "express";
import { create, getAll, getOne, update, remove } from "./category.controller.js";
import authenticate from "../../middleware/authenticate.js";
import authorize from "../../middleware/authorize.js";

const router = express.Router();
router.get("/", getAll);
router.get("/:id", getOne);
router.post("/", authenticate, authorize("admin"), create);
router.patch("/:id", authenticate, authorize("admin"), update);
router.delete("/:id", authenticate, authorize("admin"), remove);
export default router;
