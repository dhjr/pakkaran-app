const express = require('express');
const router = express.Router();
const db = require('../db');
const authMiddleware = require('../middleware/authMiddleware');

// Admin middleware - check if user is admin
const adminMiddleware = async (req, res, next) => {
  try {
    const userProfile = await db.query(
      'SELECT p.role FROM profiles p WHERE p.user_id = $1',
      [req.user.id]
    );
    
    if (userProfile.rows[0]?.role !== 'admin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    next();
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Get dashboard stats
router.get('/dashboard', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const stats = await db.query(`
      SELECT 
        (SELECT COUNT(*) FROM users) as total_users,
        (SELECT COUNT(*) FROM profiles WHERE role = 'provider') as total_providers,
        (SELECT COUNT(*) FROM profiles WHERE role = 'customer') as total_customers,
        (SELECT COUNT(*) FROM services) as total_services,
        (SELECT COUNT(*) FROM reviews) as total_reviews
    `);
    
    res.json(stats.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all users with profiles
router.get('/users', authMiddleware, adminMiddleware, async (req, res) => {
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
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all service providers with details
router.get('/providers', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const providers = await db.query(`
      SELECT 
        p.id as profile_id, p.first_name, p.last_name, p.city, p.state,
        sp.id as provider_id, sp.bio, sp.service_area_radius,
        u.email, u.is_active, u.date_joined
      FROM profiles p
      JOIN service_providers sp ON p.id = sp.profile_id
      JOIN users u ON p.user_id = u.id
      WHERE p.role = 'provider'
      ORDER BY u.date_joined DESC
    `);
    
    res.json(providers.rows);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all services
router.get('/services', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const services = await db.query(`
      SELECT s.*, 
        COUNT(ps.service_provider_id) as provider_count
      FROM services s
      LEFT JOIN provider_services ps ON s.id = ps.service_id
      GROUP BY s.id
      ORDER BY s.name_of_service
    `);
    
    res.json(services.rows);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Toggle user active status
router.patch('/users/:id/toggle-active', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const { is_active } = req.body;
    
    await db.query(
      'UPDATE users SET is_active = $1 WHERE id = $2',
      [is_active, id]
    );
    
    res.json({ message: 'User status updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Add new service
router.post('/services', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { name_of_service, description } = req.body;
    
    const result = await db.query(
      'INSERT INTO services (name_of_service, description) VALUES ($1, $2) RETURNING *',
      [name_of_service, description]
    );
    
    res.json(result.rows[0]);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(400).json({ error: 'Service already exists' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;