const express = require('express');
const app = express();
const cors = require('cors');
const db = require('./db');
const authRoutes = require('./routes/authRoutes');
app.use(express.json());

app.use(cors());

const port = process.env.PORT || 5000;

app.get('/test-db', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT NOW()');
    res.status(200).json({
      message: 'Database connection successful!',
      time: rows[0].now,
    });
  } catch (error) {
    console.error('Database connection error:', error);
    res.status(500).json({ message: 'Database connection failed.', error: error.message });
  }
});

app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('Hello World!');
});


app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})
