const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// API Endpoint to fetch GIS data from PostGIS
app.get('/api/traps', async (req, res) => {
  try {
    // This SQL query is the "Software Engineer" way:
    // It converts spatial geometry directly to GeoJSON in the database layer.
    const result = await db.query(`
      SELECT id, species_name, observation_count, location_name,
      ST_AsGeoJSON(geom)::json as geometry
      FROM trap_sites;
    `);

    // Mapping the database rows to the standard GeoJSON format
    const features = result.rows.map(row => ({
      type: 'Feature',
      properties: {
        id: row.id,
        species: row.species_name,
        count: row.observation_count,
        location: row.location_name
      },
      geometry: row.geometry
    }));

    res.json({
      type: 'FeatureCollection',
      features: features
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});