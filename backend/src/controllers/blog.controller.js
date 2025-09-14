import BlogPost from "../models/BlogPost.js";

// @desc    Get all blog posts
// @route   GET /api/blog
// @access  Public
export const getAllBlogPosts = async (req, res) => {
  try {
    const posts = await BlogPost.find({}).sort({ createdAt: -1 });
    res.status(200).json(posts);
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Server Error: Could not fetch blog posts." });
  }
};

// @desc    Get a single blog post by its slug
// @route   GET /api/blog/:slug
// @access  Public
export const getBlogPostBySlug = async (req, res) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug });

    if (post) {
      res.status(200).json(post);
    } else {
      res.status(404).json({ message: "Blog post not found." });
    }
  } catch (error) {
    console.error(error);
    res
      .status(500)
      .json({ message: "Server Error: Could not fetch blog post." });
  }
};
