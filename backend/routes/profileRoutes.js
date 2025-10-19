

import express from 'express';
import { pool } from '../db.js';
import protect from '../middleware/authMiddleware.js'; // Import the new middleware
import { check, validationResult } from 'express-validator';

const router = express.Router();

// Creates the initial profile record immediately after signup.
// router.post(
//     '/',
//     protect, // Requires a valid JWT token
//     [
//         check('role').isIn(['customer', 'provider', 'both']),
//         check('first_name').isLength({ min: 1 }).trim().escape(),
//         check('city').isLength({ min: 1 }).trim().escape(),
//     ],
//     async (req, res) => {
//         const errors = validationResult(req);
//         if (!errors.isEmpty()) {
//             return res.status(400).json({ errors: errors.array() });
//         }

//         const { first_name, last_name, role, street, city, state, latitude, longitude } = req.body;
//         const userId = req.userId; // Extracted from JWT by 'protect' middleware

//         try {
//             // 1. Check if a profile already exists for this user (prevent duplicates)
//             const existingProfile = await pool.query('SELECT id FROM profiles WHERE user_id = $1', [userId]);
//             if (existingProfile.rows.length > 0) {
//                 return res.status(409).json({ message: 'User profile already created.' });
//             }

//             // 2. Insert the new profile data
//             const result = await pool.query(
//                 `INSERT INTO profiles (user_id, first_name, last_name, role, street, city, state, latitude, longitude)
//                  VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
//                  RETURNING id, user_id, role, city`,
//                 [userId, first_name, last_name, role, street, city, state, latitude, longitude]
//             );

//             res.status(201).json({
//                 message: 'Profile created successfully.',
//                 profile: result.rows[0]
//             });

//         } catch (error) {
//             console.error('Profile creation error:', error);
//             res.status(500).json({ message: 'Server error creating profile.' });
//         }
//     }
// );

// --- GET /api/profiles/me ---
// Retrieves the logged-in user's own profile.
router.get('/me', protect, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM profiles WHERE user_id = $1', [req.userId]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Profile not found. Please create your profile.' });
        }

        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Fetch profile error:', error);
        res.status(500).json({ message: 'Server error fetching profile.' });
    }
});


export default router;