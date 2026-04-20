import { Request, Response } from "express";
import Post from "../models/Post";

// CREATE POST
export const createPost = async (req: any, res: Response) => {
  try {
    const { title, content } = req.body;

    const post = await Post.create({
      title,
      content,
      userId: req.user.userId
    });

    res.status(201).json({
      message: "Post created successfully",
      post
    });
  } catch (error) {
    res.status(500).json({ message: "Error creating post", error });
  }
};

// GET ALL POSTS (IMPORTANT FIX)
export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: "Error fetching posts", error });
  }
};

// DELETE POST (ADMIN + OWNER)
export const deletePost = async (req: any, res: Response) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // allow owner OR admin
    if (
      post.userId !== req.user.userId &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await post.deleteOne();

    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting post", error });
  }
};

// LIKE POST
export const likePost = async (req: Request, res: Response) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    post.likes += 1;
    await post.save();

    res.json({
      message: "Post liked",
      likes: post.likes
    });
  } catch (error) {
    res.status(500).json({ message: "Error liking post", error });
  }
};