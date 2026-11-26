import express from "express";
import {
  getMe,
  updateMe,
  getAll,
  getOne,
  changeRole,
  changeStatus,
  remove,
  changeMyPassword
} from "./user.controller.js";
import authenticate from "../../middleware/authenticate.js";
import authorize from "../../middleware/authorize.js";

const router = express.Router();

router.use(authenticate);
router.get("/me", getMe);
router.patch("/me", updateMe);
router.patch("/me/password", changeMyPassword);

router.get("/", authorize("admin"), getAll);
router.get("/:id", authorize("admin"), getOne);
router.patch("/:id/role", authorize("admin"), changeRole);
router.patch("/:id/status", authorize("admin"), changeStatus);
router.delete("/:id", authorize("admin"), remove);

export default router;
