import express from "express";
import { createPost, getPosts, deletePost } from "../controllers/postController";
import { authMiddleware } from "../middleware/authMiddleware";

const router = express.Router();

// create post
router.post("/", authMiddleware, createPost);

// get all posts
router.get("/", authMiddleware, getPosts);

// delete post
router.delete("/:id", authMiddleware, deletePost);

export default router;