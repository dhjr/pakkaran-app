// routes/authRoutes.js

import express from "express";
import { pool } from "../db.js"; // Use the pool object from your db.js
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { check, validationResult } from "express-validator"; //middleware for input validation
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();
const saltRounds = 10;
const JWT_SECRET = process.env.JWT_SECRET;

//  SIGNUP ROUTE

router.post(
  "/signup",
  [
    // Validation Middleware
    check("username").isLength({ min: 3 }).trim().escape(),
    check("email").isEmail().normalizeEmail(),
    check("password").isLength({ min: 6 }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;
    console.log(req.body);

    try {
      // 1. Check if user already exists
      const userExists = await pool.query(
        "SELECT 1 FROM users WHERE email = $1",
        [email]
      );
      if (userExists.rows.length > 0) {
        return res
          .status(409)
          .json({ message: "User with this email already exists." });
      }

      // 2. Hash the password
      const password_hash = await bcrypt.hash(password, saltRounds);

      // 3. Insert the new user into the database
      const result = await pool.query(
        "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email",
        [username, email, password_hash]
      );

      const newUser = result.rows[0];

      // 4. Create and sign a JWT for immediate login
      const token = jwt.sign(
        { userId: newUser.id, email: newUser.email },
        JWT_SECRET,
        { expiresIn: "1h" }
      );

      // Send success response with token and user info
      res.status(201).json({
        message: "User registered successfully",
        token,
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email,
        },
      });
    } catch (error) {
      console.error("Signup Error:", error);
      res
        .status(500)
        .json({ message: "Internal server error during registration." });
    }
  }
);

// LOGIN ROUTE
router.post(
  "/login",
  [
    // Simple validation for login fields
    check("email").isEmail(),
    check("password").notEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    try {
      // 1. Retrieve the user record by email
      const result = await pool.query(
        "SELECT id, password_hash FROM users WHERE email = $1 AND is_active = TRUE",
        [email]
      );
      const user = result.rows[0];

      if (!user) {
        // Use a generic message for security
        return res.status(401).json({ message: "Invalid credentials." });
      }

      // 2. Compare the plain password with the stored hash
      const isMatch = await bcrypt.compare(password, user.password_hash);

      if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials." });
      }

      // 3. Create and sign a JWT upon successful verification
      const token = jwt.sign({ userId: user.id, email: email }, JWT_SECRET, {
        expiresIn: "1h",
      });

      // Send success response with token
      res.status(200).json({
        message: "Login successful",
        token,
        user: { id: user.id, email: email }, // You can fetch more user details if needed
      });
    } catch (error) {
      console.error("Login Error:", error);
      res.status(500).json({ message: "Internal server error during login." });
    }
  }
);

export default router;
