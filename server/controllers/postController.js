
import Post from "../models/Post.js";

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

    const post = await Post.create({
      title,
      content,
      excerpt: excerpt || "",
      coverImage: coverImage || "",
      tags: tags || [],
      status: postStatus,
      author: req.user._id,
    });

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

    return res.status(500).json({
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
      filter.tags = tag.toLowerCase();
    }

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    const posts = await Post.find(filter)
      .populate("author", "name username profilePicture")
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
    }).sort({ updatedAt: -1 });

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
    }).populate("author", "name username profilePicture");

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
    if (tags !== undefined) post.tags = tags;
    if (status !== undefined) post.status = status;

    await post.save();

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

    return res.status(500).json({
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
