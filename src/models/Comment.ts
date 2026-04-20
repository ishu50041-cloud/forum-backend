import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
  {
    content: String,
    userId: String,
    postId: String
  },
  { timestamps: true }
);

export default mongoose.model("Comment", commentSchema);