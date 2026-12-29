
import Tag from "../models/Tag.js";
import Post from "../models/Post.js";

// @desc    Get all tags with published post counts
// @route   GET /api/tags
// @access  Public
export const getAllTags = async (req, res) => {
  try {
    const tags = await Tag.find()
      .sort({ name: 1 })
      .lean();

    const tagsWithCounts = await Promise.all(
      tags.map(async (tag) => {
        const postCount = await Post.countDocuments({
          tags: tag._id,
          status: "published",
        });

        return {
          ...tag,
          postCount,
        };
      })
    );

    res.status(200).json({
      success: true,
      count: tagsWithCounts.length,
      tags: tagsWithCounts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch tags.",
    });
  }
};

// @desc    Get published posts by tag
// @route   GET /api/tags/:slug/posts
// @access  Public
export const getPostsByTag = async (req, res) => {
  try {
    const tag = await Tag.findOne({
      slug: req.params.slug.toLowerCase(),
    });

    if (!tag) {
      return res.status(404).json({
        success: false,
        message: "Tag not found.",
      });
    }

    const posts = await Post.find({
      tags: tag._id,
      status: "published",
    })
      .populate("author", "name username profilePicture")
      .populate("tags", "name slug")
      .sort({ publishedAt: -1 });

    res.status(200).json({
      success: true,
      tag,
      count: posts.length,
      posts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch posts for this tag.",
    });
  }
};
