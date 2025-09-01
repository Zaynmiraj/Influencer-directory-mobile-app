import { users } from "../utils/mockData.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

//login for user
export const login = (req, res) => {
  try {
    const { email, password } = req.body;
    const user = users[email];
    if (!user) return res.status(400).json({ message: "User not found" });

    if (user && user.password === password) {
      const token = jwt.sign(
        { email, role: user.role },
        process.env.JWT_SECRET,
        {
          expiresIn: "1h",
        }
      );
      return res.json({
        access_token: token,
        user: { email, role: user.role },
      });
    }
    return res.status(400).json({ message: "Incorrect password" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//get current user
export const me = async (req, res) => {
  try {
    const user = req.user;
    return res.json(user);
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

//health
export const health = async (req, res) => {
  try {
    return res.json({
      status: "ok",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server error",
    });
  }
};
