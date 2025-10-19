

import express from 'express';
import { pool } from '../db.js';

const router = express.Router();

// --- GET /api/search/providers ---
// Finds providers based on service name, city, or other criteria.
router.get('/providers', async (req, res) => {
    // 1. Extract Query Parameters
    const { 
        service_name, 
        city, 
      
    } = req.query;

    let query = `
        SELECT 
            p.id AS profile_id,
            p.first_name,
            p.last_name,
            p.city,
            p.state,
            sp.id AS provider_id,
            sp.bio,
            COALESCE(
                json_agg(
                    json_build_object(
                        'service_name', s.name_of_service,
                        'hourly_wage', ps.price
                    )
                ) FILTER (WHERE s.id IS NOT NULL), '[]'
            ) AS services_offered
        FROM 
            profiles p
        JOIN 
            service_providers sp ON p.id = sp.profile_id
        LEFT JOIN
            provider_services ps ON sp.id = ps.service_provider_id
        LEFT JOIN
            services s ON ps.service_id = s.id
    `;
    
    // 3. Build WHERE and HAVING Clauses
    const whereConditions = [];
    const queryParams = [];
    let paramIndex = 1;

    // Filter by Service Name (case-insensitive partial match)
    if (service_name) {
        // We need to filter based on the *aggregated* service names, 
        // but it's simpler and more efficient to filter by service name during the JOIN
        whereConditions.push(`s.name_of_service ILIKE $${paramIndex}`);
        queryParams.push(`%${service_name}%`);
        paramIndex++;
    }

    // Filter by City (case-insensitive exact match)
    if (city) {
        // If searching by city, we filter the profiles table directly
        whereConditions.push(`p.city ILIKE $${paramIndex}`);
        queryParams.push(city); // We can use exact match or LIKE '%city%' depending on requirement
        paramIndex++;
    }

    // Append WHERE clause if conditions exist
    if (whereConditions.length > 0) {
        // Ensure the initial WHERE clause structure is correct
        query += ` WHERE ${whereConditions.join(' AND ')}`;
    }
    
    // 4. Group and Execute
    query += `
        GROUP BY p.id, p.first_name, p.last_name, p.city, p.state, sp.id, sp.bio
        ORDER BY p.first_name;
    `;

    try {
        const result = await pool.query(query, queryParams);
        
        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'No providers found matching your criteria.' });
        }
        
        res.status(200).json(result.rows);

    } catch (error) {
        console.error('Provider Search Error:', error);
        res.status(500).json({ message: 'Server error during provider search.' });
    }
});

export default router;