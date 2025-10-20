import express from "express";
import { pool } from "../db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { check, validationResult } from "express-validator";
import dotenv from "dotenv";
dotenv.config();

const router = express.Router();
const saltRounds = 10;
const JWT_SECRET = process.env.JWT_SECRET;

//  SIGNUP ROUTE

router.post(
  "/signup",
  [
    // Validation middleware
    check("username").isLength({ min: 3 }).trim().escape(),
    check("email").isEmail().normalizeEmail(),
    check("password").isLength({ min: 6 }),

    check("first_name").isLength({ min: 1 }).trim().escape(),
    check("role")
      .isIn(["customer", "provider", "both"])
      .withMessage("Role must be customer, provider, or both."),

    check("phone_number").custom((value, { req }) => {
      if (
        ["provider", "both"].includes(req.body.role) &&
        (!value || value.length < 10 || value.length > 10)
      ) {
        throw new Error("Phone number (10 chars) is required for providers.");
      }
      return true;
    }),
    check("city").custom((value, { req }) => {
      if (
        ["provider", "both"].includes(req.body.role) &&
        (!value || value.length < 1)
      ) {
        throw new Error("City is required for providers.");
      }
      return true;
    }),

    check("service_name").custom((value, { req }) => {
      if (
        ["provider", "both"].includes(req.body.role) &&
        (!value || value.length < 1)
      ) {
        throw new Error("A primary service name is required for providers.");
      }
      return true;
    }),
    check("hourly_wage").custom((value, { req }) => {
      if (
        ["provider", "both"].includes(req.body.role) &&
        (isNaN(value) || Number(value) < 0)
      ) {
        throw new Error(
          "Hourly wage must be a non-negative number for providers."
        );
      }
      return true;
    }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      username,
      email,
      password,
      first_name,
      last_name,
      role,
      phone_number,
      bio,
      street,
      city,
      state,
      latitude,
      longitude,
      service_name,
      service_description,
      hourly_wage,
    } = req.body;

    let client;

    try {
      const userExists = await pool.query(
        "SELECT 1 FROM users WHERE email = $1",
        [email]
      );
      if (userExists.rows.length > 0) {
        return res
          .status(409)
          .json({ message: "User with this email already exists." });
      }

      client = await pool.connect();
      await client.query("BEGIN");

      //password hashing
      const password_hash = await bcrypt.hash(password, saltRounds);

      //insertion to users table
      const userResult = await client.query(
        "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email",
        [username, email, password_hash]
      );

      const newUserId = userResult.rows[0].id;
      const newUser = userResult.rows[0];

      //insertion to profiles table
      const profileResult = await client.query(
        `INSERT INTO profiles (user_id, first_name, last_name, role, street, city, state, latitude, longitude, phone_number)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
         RETURNING id`,
        [
          newUserId,
          first_name,
          last_name,
          role,
          street,
          city,
          state,
          latitude,
          longitude,
          phone_number,
        ]
      );
      const profileId = profileResult.rows[0].id;

      if (["provider", "both"].includes(role)) {
        let serviceResult = await client.query(
          "SELECT id FROM services WHERE name_of_service = $1",
          [service_name]
        );

        let serviceId;

        if (serviceResult.rows.length === 0) {
          serviceResult = await client.query(
            "INSERT INTO services (name_of_service, description) VALUES ($1, $2) RETURNING id",
            [service_name, service_description || null]
          );
          serviceId = serviceResult.rows[0].id;
        } else {
          serviceId = serviceResult.rows[0].id;
        }

        const providerResult = await client.query(
          `INSERT INTO service_providers (profile_id, bio)
               VALUES ($1, $2)
               RETURNING id`,
          [profileId, bio]
        );
        const serviceProviderId = providerResult.rows[0].id;

        await client.query(
          `INSERT INTO provider_services (service_provider_id, service_id, price)
               VALUES ($1, $2, $3)`,
          [serviceProviderId, serviceId, hourly_wage]
        );
      }

      await client.query("COMMIT");

      const token = jwt.sign(
        { userId: newUserId, email: newUser.email },
        JWT_SECRET,
        { expiresIn: "1h" }
      );
      //response
      res.status(201).json({
        message: "Registration and Profile created successfully.",
        token,
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email,
          role: role,
        },
      });
    } catch (error) {
      console.error("Signup Transaction Error:", error);

      if (client) {
        try {
          await client.query("ROLLBACK");
        } catch (rollbackError) {
          console.error("Error during transaction rollback:", rollbackError);
        }
      }

      res
        .status(500)
        .json({ message: "Internal server error during registration." });
    } finally {
      if (client) {
        client.release();
      }
    }
  }
);

// LOGIN ROUTE
router.post(
  "/login",
  [
    //validation middleware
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
      //check user existence - JOIN with profiles to get role
      const result = await pool.query(
        `SELECT u.id, u.password_hash, p.role 
         FROM users u 
         JOIN profiles p ON u.id = p.user_id 
         WHERE u.email = $1 AND u.is_active = TRUE`,
        [email]
      );
      const user = result.rows[0];

      if (!user) {
        return res.status(401).json({ message: "Invalid credentials." });
      }

      //password verification
      const isMatch = await bcrypt.compare(password, user.password_hash);

      if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials." });
      }

      //token generation
      const token = jwt.sign({ userId: user.id, email: email }, JWT_SECRET, {
        expiresIn: "1h",
      });

      //response - now includes role
      res.status(200).json({
        message: "Login successful",
        token,
        user: {
          id: user.id,
          email: email,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Login Error:", error);
      res.status(500).json({ message: "Internal server error during login." });
    }
  }
);

export default router;
