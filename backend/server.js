import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { pool } from './db.js';
//import authRoutes from './routes/authRoutes';
dotenv.config();

const app = express();
app.use(express.json());


app.use(cors());

const PORT = process.env.PORT || 5000;

// const createTable = async () => {
//   const client = await pool.connect();
//   try {
//     await client.query(`
//       CREATE TABLE IF NOT EXISTS users (
//         id SERIAL PRIMARY KEY,
//         username VARCHAR(100) NOT NULL UNIQUE,
//         email VARCHAR(255) NOT NULL UNIQUE,
//         password VARCHAR(255) NOT NULL UNIQUE,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//       );
//     `);
//     console.log('Table "users" is ready');
//   } catch (err) {
//     console.error('Error creating table:', err);
//   } finally {
//     client.release();
//   }
// };

app.get("/test-db", async (req, res) => {
  try {
    
    const { rows } = await pool.query('SELECT NOW()'); 
    res.status(200).json({
      message: "Supabase connection successful!",
      sample: data,
    });
  } catch (error) {
    console.error("Supabase connection error:", error.message);
    res.status(500).json({
      message: "Supabase connection failed.",
      error: error.message,
    });
  }
});

//app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('Hello World!');
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
})
