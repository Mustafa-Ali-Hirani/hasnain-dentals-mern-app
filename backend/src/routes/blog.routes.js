import express from "express";
import {
  getAllBlogPosts,
  getBlogPostBySlug,
} from "../controllers/blog.controller.js";

const router = express.Router();

// Route to get all posts
router.get("/", getAllBlogPosts);

// Route to get a single post by its slug
router.get("/:slug", getBlogPostBySlug);

export default router;
