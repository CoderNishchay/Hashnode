
import express from "express";
import {
  getUserProfile,
  updateMyProfile,
} from "../controllers/userController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Update the logged-in user's profile (protected)
router.put("/me", protect, updateMyProfile);

// Get a public user profile
router.get("/:id", getUserProfile);

export default router;
