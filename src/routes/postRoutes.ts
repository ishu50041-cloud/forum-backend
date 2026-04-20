import express from "express";
import { createPost, getPosts, deletePost } from "../controllers/postController";
import { authMiddleware } from "../middleware/authMiddleware";
import { likePost } from "../controllers/postController";
const router = express.Router();

// create post
router.post("/", authMiddleware, createPost);

// get all posts
router.get("/", authMiddleware, getPosts);
router.post("/:id/like", authMiddleware, likePost);
// delete post
router.delete("/:id", authMiddleware, deletePost);

export default router;
