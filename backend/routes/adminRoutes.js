import express from "express";

import { pool as db } from "../db.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Admin middleware - check if user is admin
const adminMiddleware = async (req, res, next) => {
  try {
    const userProfile = await db.query(
      "SELECT p.role FROM profiles p WHERE p.user_id = $1",
      [req.userId]
    );

    if (userProfile.rows.length === 0 || userProfile.rows[0].role !== "admin") {
      return res.status(403).json({ message: "Admin access required" });
    }
    next();
  } catch (error) {
    console.error("Admin middleware error:", error);
    res.status(500).json({ message: "Server error during admin check" });
  }
};

// --- GET /dashboard ---

router.get("/dashboard", protect, adminMiddleware, async (req, res) => {
  try {
    const stats = await db.query(`
 SELECT
 (SELECT COUNT(*)::int FROM users) as total_users,
 (SELECT COUNT(*)::int FROM profiles WHERE role IN ('provider', 'both')) as total_providers,
 (SELECT COUNT(*)::int FROM profiles WHERE role IN ('customer', 'both')) as total_customers,
 (SELECT COUNT(*)::int FROM services) as total_services,
 (SELECT COUNT(*)::int FROM reviews) as total_reviews
 `);

    res.json(stats.rows[0]);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// --- GET /users ---

router.get("/users", protect, adminMiddleware, async (req, res) => {
  try {
    const users = await db.query(`
SELECT
 u.id, u.username, u.email, u.is_active, u.date_joined,
 p.first_name, p.last_name, p.role, p.city, p.state
FROM users u
LEFT JOIN profiles p ON u.id = p.user_id
ORDER BY u.date_joined DESC
 `);

    res.json(users.rows);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// --- GET /providers ---

// router.get("/providers", protect, adminMiddleware, async (req, res) => {
//   try {
//     const providers = await db.query(`
//  SELECT
//  p.id as profile_id, p.first_name, p.last_name, p.city, p.state,
//  sp.id as provider_id, sp.bio, sp.service_area_radius,
//  u.email, u.is_active, u.date_joined
// FROM profiles p
// JOIN service_providers sp ON p.id = sp.profile_id
//  JOIN users u ON p.user_id = u.id
//  WHERE p.role IN ('provider', 'both')
//  ORDER BY u.date_joined DESC
//  `);

//     res.json(providers.rows);
//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

// --- GET /providers ---
// --- GET /providers ---
router.get("/providers", protect, adminMiddleware, async (req, res) => {
  try {
    console.log("Attempting to fetch providers with single-line query...");

    const queryText =
      "SELECT p.id as profile_id, p.first_name, p.last_name, p.city, p.state, p.user_id, sp.id as provider_id, sp.bio, u.email, u.is_active, u.date_joined FROM profiles p JOIN service_providers sp ON p.id = sp.profile_id JOIN users u ON p.user_id = u.id WHERE p.role IN ('provider', 'both') ORDER BY u.date_joined DESC";

    const providers = await db.query(queryText);

    console.log(
      "Providers query successful, found:",
      providers.rows.length,
      "providers"
    );
    res.json(providers.rows);
  } catch (error) {
    console.error("Error in single-line /providers query:", error);
    res.status(500).json({
      message: "Server error in providers query: " + error.message,
      detail: error.detail,
    });
  }
});

// --- GET /services ---

router.get("/services", protect, adminMiddleware, async (req, res) => {
  try {
    const services = await db.query(`
 SELECT s.*,
 COUNT(ps.service_provider_id)::int as provider_count
 FROM services s
 LEFT JOIN provider_services ps ON s.id = ps.service_id
GROUP BY s.id
 ORDER BY s.name_of_service
 `);

    res.json(services.rows);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// --- PATCH /users/:id/toggle-active ---

router.patch(
  "/users/:id/toggle-active",
  protect,
  adminMiddleware,
  async (req, res) => {
    try {
      const { id } = req.params;
      const { is_active } = req.body;

      await db.query("UPDATE users SET is_active = $1 WHERE id = $2", [
        is_active,
        id,
      ]);

      res.json({ message: `User ${id} status updated successfully` });
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  }
);

// --- POST /services ---

router.post("/services", protect, adminMiddleware, async (req, res) => {
  try {
    const { name_of_service, description } = req.body;

    const result = await db.query(
      "INSERT INTO services (name_of_service, description) VALUES ($1, $2) RETURNING *",
      [name_of_service, description]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === "23505") {
      return res.status(400).json({ message: "Service already exists" });
    }
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
