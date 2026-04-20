import { Request, Response} from "express";
import Post from "../models/post";

// CREATE POST
export const createPost = async (req: any, res: Response) => {
  const { title, content } = req.body;

  const post = await Post.create({
    title,
    content,
    userId: req.user.userId
  });

  res.json({
    message: "Post created successfully",
    post
  });
};

// GET POSTS
export const getPosts = async (req: any, res: Response) => {
  const posts = await Post.find({ userId: req.user.userId });
  res.json(posts);
};

// DELETE POST
export const deletePost = async (req: any, res: Response) => {
  const post = await Post.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.userId
  });

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json({ message: "Post deleted successfully" });
};