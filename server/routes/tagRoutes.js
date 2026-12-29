
import express from "express";
import {
  getAllTags,
  getPostsByTag,
} from "../controllers/tagController.js";

const router = express.Router();

// Get all tags
router.get("/", getAllTags);

// Get published posts belonging to a tag
router.get("/:slug/posts", getPostsByTag);

export default router;
