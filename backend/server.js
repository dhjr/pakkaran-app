import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { pool } from "./db.js";
import authRoutes from "./routes/authRoutes.js";
import profileRoutes from "./routes/profileRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import providerRoutes from "./routes/providerRoute.js";
import adminRoutes from "./routes/adminRoutes.js";
dotenv.config();

const app = express();
app.use(express.json());

app.use(cors());
app.use((req, res, next) => {
  console.log(req.method, req.url, req.body);
  next();
});

const PORT = process.env.PORT || 5000;



app.get('/test-db', async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT NOW()");
    res.status(200).json({
      message: "Database connection successful!",
      time: rows[0].now,
    });
  } catch (error) {
    console.error("Database connection error:", error);
    res
      .status(500)
      .json({ message: "Database connection failed.", error: error.message });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/providers', providerRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
