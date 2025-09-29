

const express = require('express');
const router = express.Router();

const supabase = require('../db'); 


// 1. REGISTER ENDPOINT: ONLY CREATES NEW USERS (HTTP 201)
router.post('/register', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    try {
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password,
        });

        if (error) {
            // This is crucial: Returning the error message for the frontend to check.
            return res.status(400).json({ 
                message: 'Registration failed.', 
                error: error.message 
            });
        }

        // Registration Success: Return the session for immediate login on the client
        res.status(201).json({ 
            message: 'User registered successfully!', 
            userId: data.user.id,
            session: data.session // Send the session for immediate client login
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: 'Internal server error.' });
    }
});


// 2. LOGIN ENDPOINT: ONLY AUTHENTICATES EXISTING USERS (HTTP 200)
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required.' });
    }

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password,
        });

        if (error) {
            // Use 401 Unauthorized for incorrect credentials
            return res.status(401).json({ 
                message: 'Login failed: Invalid credentials or unverified account.', 
                error: error.message 
            });
        }

        // Login successful: Send the session data back
        res.status(200).json({ 
            message: 'Login successful!',
            user: data.user,
            session: data.session 
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: 'Internal server error.' });
    }
});

module.exports = router;