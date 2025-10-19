

import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET;

const protect = (req, res, next) => {
    // 1. Check for the Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Not authorized, token missing or invalid format.' });
    }

    // 2. Extract the token
    const token = authHeader.split(' ')[1];

    try {
        // 3. Verify the token using the secret key
        const decoded = jwt.verify(token, JWT_SECRET);
        
        // 4. Attach the user ID to the request object
        // NOTE: The ID here is the INT/SERIAL ID from the 'users' table.
        req.userId = decoded.userId; 
        
        // 5. Continue to the next middleware or route handler
        next();
    } catch (error) {
        console.error('JWT verification failed:', error);
        return res.status(401).json({ message: 'Not authorized, token failed.' });
    }
};

export default protect;