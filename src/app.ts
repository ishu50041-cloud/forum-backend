import express from "express";
import authRoutes from "./routes/authRoutes";
import postRoutes from "./routes/postRoutes";
import { connectDB } from "./config/db";

const app = express();

app.use(express.json());
connectDB();
// auth routes
app.use("/auth", authRoutes);
app.use("/posts", postRoutes);

// home route
app.get("/", (req, res) => {
  res.send("API Running ");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});