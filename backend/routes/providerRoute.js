import express from 'express';
import { pool } from '../db.js';

const router = express.Router();


router.get('/:providerId', async (req, res) => {
    const { providerId } = req.params; // This is the ID from the service_providers table (sp.id)

    const providerDetailsQuery = `
        SELECT 
            p.first_name,
            p.last_name,
            p.city,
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
            sp.id = $1
        GROUP BY p.first_name, p.last_name, p.city, sp.bio, sp.id;
    `;

    try {
        const result = await pool.query(providerDetailsQuery, [providerId]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Service Provider not found.' });
        }
        
        res.status(200).json(result.rows[0]);

    } catch (error) {
        console.error('Public Provider View Error:', error);
        res.status(500).json({ message: 'Server error fetching provider profile.' });
    }
});

export default router;