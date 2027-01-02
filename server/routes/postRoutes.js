
import express from "express";

import {
  createPost,
  getAllPosts,
  getMyPosts,
  getPostBySlug,
  updatePost,
  deletePost,
} from "../controllers/postController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all published posts
router.get("/", getAllPosts);

// Get posts of logged-in user (PRD endpoint)
router.get("/mine", protect, getMyPosts);

// Keep the old endpoint temporarily for compatibility
router.get("/my-posts", protect, getMyPosts);

// Create a new post
router.post("/", protect, createPost);

// Get a single post by slug
router.get("/:slug", getPostBySlug);

// Update a post
router.put("/:id", protect, updatePost);

// Delete a post
router.delete("/:id", protect, deletePost);

export default router;
