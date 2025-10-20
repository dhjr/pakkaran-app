import express from 'express';
import { pool } from '../db.js';
import protect from '../middleware/authMiddleware.js'; 

const router = express.Router();

router.get('/me', protect, async (req, res) => {
    const userId = req.userId; //obtained from middleware

    try {
       //check if user exist or not
        const profileQuery = await pool.query(
            `SELECT p.*, u.email
                FROM profiles p
                JOIN users u ON p.user_id = u.id
                WHERE p.user_id = $1`,
            [userId]
        );

        if (profileQuery.rows.length === 0) {
            return res.status(404).json({ message: 'Profile not found.' });
        }
        
        let profileData = profileQuery.rows[0];
        const role = profileData.role;
        
        //returning info based on role
        if (role === 'provider' || role === 'both') {
            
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
               
                profileData = {
                    ...profileData,
                    ...providerResult.rows[0],
                    isProvider: true 
                };
            }
        }
        
        //removing sensitive info but KEEPING THE ROLE
        delete profileData.user_id;
        delete profileData.id; 

        // Ensure role is included in the response for admin panel
        const responseData = {
            ...profileData,
            role: role // Explicitly include role
        };

        res.status(200).json(responseData);

    } catch (error) {
        console.error('Role-aware profile fetch error:', error);
        res.status(500).json({ message: 'Server error fetching profile.' });
    }
});

// ... rest of your existing code (PUT and DELETE routes) remains the same
router.put('/me', protect, async (req, res) => {
    const userId = req.userId;
    const { 
        first_name, last_name, phone_number, street, city, state, latitude, longitude,
        bio 
    } = req.body;

    let client;

    try {
        client = await pool.connect();
        await client.query('BEGIN');

        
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

      
        if ((role === 'provider' || role === 'both') && (bio !== undefined)) {
           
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