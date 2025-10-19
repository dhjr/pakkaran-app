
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


// ... existing imports and router setup

// --- PUT /api/profiles/me (EDIT Profile) ---
router.put('/me', protect, async (req, res) => {
    const userId = req.userId;
    const { 
        first_name, last_name, phone_number, street, city, state, latitude, longitude,
        bio // Provider specific field
    } = req.body;

    let client;

    try {
        client = await pool.connect();
        await client.query('BEGIN');

        // 1. Get the current profile data and role (needed for conditional updates)
        const profileResult = await client.query(
            'SELECT id, role FROM profiles WHERE user_id = $1', 
            [userId]
        );

        if (profileResult.rows.length === 0) {
            await client.query('ROLLBACK');
            return res.status(404).json({ message: 'Profile not found.' });
        }
        
        const profileId = profileResult.rows[0].id;
        const role = profileResult.rows[0].role;
        
        // 2. Update the common PROFILES table fields
        const updateProfileQuery = `
            UPDATE profiles SET 
                first_name = COALESCE($1, first_name),
                last_name = COALESCE($2, last_name),
                phone_number = COALESCE($3, phone_number),
                street = COALESCE($4, street),
                city = COALESCE($5, city),
                state = COALESCE($6, state),
                latitude = COALESCE($7, latitude),
                longitude = COALESCE($8, longitude)
            WHERE user_id = $9
            RETURNING *;
        `;
        
        const updatedProfile = await client.query(updateProfileQuery, [
            first_name, last_name, phone_number, street, city, state, latitude, longitude, userId
        ]);
        
        let providerUpdated = false;

        // 3. Conditional Update for Service Provider
        if ((role === 'provider' || role === 'both') && (bio !== undefined)) {
            // Update the SERVICE_PROVIDERS table
            const updateProviderQuery = `
                UPDATE service_providers SET 
                    bio = $1
                WHERE profile_id = $2
                RETURNING id;
            `;
            const providerUpdateResult = await client.query(updateProviderQuery, [bio, profileId]);
            
            if (providerUpdateResult.rows.length > 0) {
                providerUpdated = true;
            }
        }
        
        await client.query('COMMIT');

        res.status(200).json({ 
            message: 'Profile updated successfully.', 
            profile: updatedProfile.rows[0],
            providerDetailsUpdated: providerUpdated
        });

    } catch (error) {
        console.error('Profile update transaction error:', error);
        if (client) {
            await client.query('ROLLBACK');
        }
        res.status(500).json({ message: 'Server error during profile update.' });
    } finally {
        if (client) {
            client.release();
        }
    }
});

//
router.delete('/me', protect, async (req, res) => {
    const userId = req.userId;

    try {
    

        const deleteResult = await pool.query(
            'DELETE FROM users WHERE id = $1 RETURNING id', 
            [userId]
        );

        if (deleteResult.rows.length === 0) {
            return res.status(404).json({ message: 'User not found or already deleted.' });
        }

        res.status(200).json({ 
            message: 'Account and all associated data deleted successfully.',
            userId: userId
        });

    } catch (error) {
        console.error('Account deletion error:', error);
        // If CASCADE is not set up correctly, this will fail with a foreign key violation error (23503)
        if (error.code === '23503') {
             return res.status(500).json({ 
                 message: 'Deletion failed due to missing cascade rules. Please contact support.', 
                 error: error.message 
             });
        }
        res.status(500).json({ message: 'Server error during account deletion.' });
    }
});




export default router;