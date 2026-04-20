import { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


let users: any[] = [];

export const register = async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = { id: Date.now(), name, email, password: hashedPassword };

  users.push(user);

  res.json({
    message: "User registered successfully",
    user: { name, email }
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);

  if (!user) {
    return res.status(400).json({ message: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { userId: user.id },
    "secretkey",
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login successful",
    token
  });
};