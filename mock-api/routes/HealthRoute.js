import express from "express";
import { health } from "../controllers/AuthController.js";

const router = express.Router();

router.route("/").get(health);

export default router;
