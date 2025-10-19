
import express from 'express';
import { pool } from '../db.js';
import protect from '../middleware/authMiddleware.js'; 

const router = express.Router();

// --- GET /api/profiles/me ---
// Retrieves profile data dynamically based on the user's role.
router.get('/me', protect, async (req, res) => {
    const userId = req.userId; // Extracted from JWT by 'protect' middleware

    try {
        // 1. Get the base profile data and the role (from the profiles table)
        const profileQuery = await pool.query(
            // We select ALL columns from the profiles table
            'SELECT * FROM profiles WHERE user_id = $1', 
            [userId]
        );

        if (profileQuery.rows.length === 0) {
            return res.status(404).json({ message: 'Profile not found.' });
        }
        
        let profileData = profileQuery.rows[0];
        const role = profileData.role;
        
        // 2. Conditional Logic for Service Provider
        if (role === 'provider' || role === 'both') {
            // A. SQL to fetch all provider-specific data (bio, services, etc.)
            const providerDetailsQuery = `
                SELECT 
                    sp.bio, 
                    COALESCE(
                        json_agg(
                            json_build_object(
                                'service_name', s.name_of_service,
                                'service_description', s.description,
                                'hourly_wage', ps.price
                            )
                        ) FILTER (WHERE s.id IS NOT NULL), '[]'
                    ) AS services_offered
                FROM 
                    service_providers sp
                JOIN 
                    profiles p ON sp.profile_id = p.id
                LEFT JOIN
                    provider_services ps ON ps.service_provider_id = sp.id
                LEFT JOIN
                    services s ON s.id = ps.service_id
                WHERE 
                    p.user_id = $1
                GROUP BY sp.id;
            `;

            const providerResult = await pool.query(providerDetailsQuery, [userId]);

            if (providerResult.rows.length > 0) {
                // Merge provider details (which includes bio and services_offered) into the base profile data
                profileData = {
                    ...profileData,
                    ...providerResult.rows[0],
                    isProvider: true // Flag for the frontend
                };
            }
        }
        
        // Remove sensitive/internal fields
        delete profileData.user_id;
        delete profileData.id; 

        res.status(200).json(profileData);

    } catch (error) {
        console.error('Role-aware profile fetch error:', error);
        res.status(500).json({ message: 'Server error fetching profile.' });
    }
});





export default router;