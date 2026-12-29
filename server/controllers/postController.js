
import Post from "../models/Post.js";
import Tag from "../models/Tag.js";
import slugify from "slugify";

// Find existing tags or create new tags
const resolveTags = async (tagNames = []) => {
  if (!Array.isArray(tagNames)) {
    throw new Error("Tags must be an array");
  }

  const tagIds = [];

  for (const rawTag of tagNames) {
    if (typeof rawTag !== "string") {
      throw new Error("Each tag must be a string");
    }

    const name = rawTag.trim().toLowerCase();

    if (!name) continue;

    const slug = slugify(name, {
      lower: true,
      strict: true,
      trim: true,
    });

    if (!slug) continue;

    let tag = await Tag.findOne({ slug });

    if (!tag) {
      try {
        tag = await Tag.create({ name, slug });
      } catch (error) {
        // Handle two requests creating the same tag
        if (error.code === 11000) {
          tag = await Tag.findOne({ slug });
        } else {
          throw error;
        }
      }
    }

    if (tag) {
      tagIds.push(tag._id);
    }
  }

  // Remove duplicate tag references
  return [
    ...new Map(
      tagIds.map((id) => [id.toString(), id])
    ).values(),
  ];
};

// Create a new blog post
export const createPost = async (req, res) => {
  try {
    const {
      title,
      content,
      excerpt,
      coverImage,
      tags,
      status,
    } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: "Title and content are required",
      });
    }

    const postStatus = status || "draft";

    if (!["draft", "published"].includes(postStatus)) {
      return res.status(400).json({
        message: "Invalid post status",
      });
    }

    const tagIds = await resolveTags(tags || []);

    const post = await Post.create({
      title,
      content,
      excerpt: excerpt || "",
      coverImage: coverImage || "",
      tags: tagIds,
      status: postStatus,
      author: req.user._id,
    });

    await post.populate([
      {
        path: "author",
        select: "name username profilePicture",
      },
      {
        path: "tags",
        select: "name slug",
      },
    ]);

    return res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "A post with this title already exists",
      });
    }

    return res.status(400).json({
      message: error.message,
    });
  }
};

// Get all published posts
export const getAllPosts = async (req, res) => {
  try {
    const { tag, search } = req.query;

    const filter = {
      status: "published",
    };

    if (tag) {
      const tagDocument = await Tag.findOne({
        slug: tag.toLowerCase(),
      });

      if (!tagDocument) {
        return res.status(200).json({
          count: 0,
          posts: [],
        });
      }

      filter.tags = tagDocument._id;
    }

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    const posts = await Post.find(filter)
      .populate("author", "name username profilePicture")
      .populate("tags", "name slug")
      .sort({ publishedAt: -1 });

    return res.status(200).json({
      count: posts.length,
      posts,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// Get posts of logged-in user
export const getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({
      author: req.user._id,
    })
      .populate("tags", "name slug")
      .sort({ updatedAt: -1 });

    return res.status(200).json({
      count: posts.length,
      posts,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// Get a single published post by slug
export const getPostBySlug = async (req, res) => {
  try {
    const post = await Post.findOne({
      slug: req.params.slug,
      status: "published",
    })
      .populate("author", "name username profilePicture")
      .populate("tags", "name slug");

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    return res.status(200).json({
      post,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// Update an existing post
export const updatePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    // Check post ownership
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to update this post",
      });
    }

    const {
      title,
      content,
      excerpt,
      coverImage,
      tags,
      status,
    } = req.body;

    if (status && !["draft", "published"].includes(status)) {
      return res.status(400).json({
        message: "Invalid post status",
      });
    }

    if (title !== undefined) post.title = title;
    if (content !== undefined) post.content = content;
    if (excerpt !== undefined) post.excerpt = excerpt;
    if (coverImage !== undefined) post.coverImage = coverImage;

    if (tags !== undefined) {
      post.tags = await resolveTags(tags);
    }

    if (status !== undefined) {
      post.status = status;
    }

    await post.save();

    await post.populate([
      {
        path: "author",
        select: "name username profilePicture",
      },
      {
        path: "tags",
        select: "name slug",
      },
    ]);

    return res.status(200).json({
      message: "Post updated successfully",
      post,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "A post with this title already exists",
      });
    }

    return res.status(400).json({
      message: error.message,
    });
  }
};

// Delete an existing post
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    // Check post ownership
    if (post.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You are not allowed to delete this post",
      });
    }

    await post.deleteOne();

    return res.status(200).json({
      message: "Post deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};
