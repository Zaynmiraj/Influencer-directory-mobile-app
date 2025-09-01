import express from "express";
import { login, me } from "../controllers/AuthController.js";
import multer from "multer";
import { protect } from "../middleware/protect.js";

const router = express.Router();
const upload = multer();

//login for user
router.route("/login").post(upload.none(), login);

//get current user
router.route("/me").get(protect, me);

export default router;
