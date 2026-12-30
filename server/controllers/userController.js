
import mongoose from "mongoose";
import User from "../models/User.js";
import Post from "../models/Post.js";

// Get a public user profile and their published posts
export const getUserProfile = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB user ID
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    // Find public user information only
    const user = await User.findById(id).select(
      "name username bio profilePicture createdAt"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Fetch only published posts by this user
    const posts = await Post.find({
      author: user._id,
      status: "published",
    })
      .populate("tags", "name slug")
      .sort({ publishedAt: -1 });

    return res.status(200).json({
      success: true,
      user,
      count: posts.length,
      posts,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch user profile",
    });
  }
};

