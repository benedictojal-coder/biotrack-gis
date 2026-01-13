const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// A simple helper to verify the connection
pool.on('connect', () => {
  console.log('✅ Connected to the PostGIS Database');
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};