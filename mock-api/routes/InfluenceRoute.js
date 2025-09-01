import express from "express";
import { protect } from "../middleware/protect.js";
import {
  createInfluencer,
  deleteInfluencer,
  getInfluencerById,
  getInfluencers,
  updateInfluencer,
} from "../controllers/influencerController.js";
import multer from "multer";

const router = express.Router();
const upload = multer();

//get all influencers with filters
router.route("/").get(protect, getInfluencers);

//create new influencer
router.route("/").post(protect, upload.none(), createInfluencer);

//get influencer by id
router.route("/:id").get(protect, getInfluencerById);

//update influencer by id
router.route("/:id").patch(protect, upload.none(), updateInfluencer);

//delete influencer
router.route("/:id").delete(protect, deleteInfluencer);

export default router;
