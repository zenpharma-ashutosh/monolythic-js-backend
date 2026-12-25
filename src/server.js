// src/server.js
import dotenv from 'dotenv';
import app from './app.js';
import { pool } from './config/db.js';

dotenv.config();

const PORT = process.env.PORT || 8080;

async function startServer() {
  try {
    await pool.query('SELECT 1');
    console.log('Connected to PostgreSQL');
    app.listen(PORT, () => {
      console.log(`Pharma Monolith API running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to connect to PostgreSQL:', err);
    process.exit(1);
  }
}

startServer();