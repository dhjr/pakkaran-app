

import express from 'express';
import { pool } from '../db.js';
import protect from '../middleware/authMiddleware.js'; // Import the new middleware
import { check, validationResult } from 'express-validator';

const router = express.Router();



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