import { Request, Response } from "express";
import Comment from "../models/Comment";

// ADD COMMENT
export const addComment = async (req: any, res: Response) => {
  try {
    const { content, postId } = req.body;

    const comment = await Comment.create({
      content,
      postId,
      userId: req.user.userId
    });

    res.status(201).json({
      message: "Comment added",
      comment
    });
  } catch (error) {
    res.status(500).json({ message: "Error adding comment" });
  }
};

// GET COMMENTS FOR A POST
export const getComments = async (req: Request, res: Response) => {
  try {
    const comments = await Comment.find({
      postId: req.params.postId
    }).sort({ createdAt: -1 });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ message: "Error fetching comments" });
  }
};

// DELETE COMMENT
export const deleteComment = async (req: any, res: Response) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (
      comment.userId !== req.user.userId &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await comment.deleteOne();

    res.json({ message: "Comment deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting comment" });
  }
};