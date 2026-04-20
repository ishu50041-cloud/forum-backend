import { Request, Response } from "express";
import User from "../models/User";
import Post from "../models/Post";
import Comment from "../models/Comment";

export const getStats = async (req: any, res: Response) => {
  try {
    // only admin allowed
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const totalUsers = await User.countDocuments();
    const totalPosts = await Post.countDocuments();
    const totalComments = await Comment.countDocuments();

    res.json({
      totalUsers,
      totalPosts,
      totalComments
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching stats" });
  }
};