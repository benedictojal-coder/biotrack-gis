const db = require('./db');

const seed = async () => {
  try {
    
    await db.query(`CREATE EXTENSION IF NOT EXISTS postgis;`);
    await db.query(`
      CREATE TABLE IF NOT EXISTS trap_sites (
        id SERIAL PRIMARY KEY,
        species_name VARCHAR(100),
        location_name VARCHAR(100),
        observation_count INTEGER,
        geom GEOMETRY(Point, 4326)
      );
    `);

    
    await db.query(`
      INSERT INTO trap_sites (species_name, location_name, observation_count, geom)
      VALUES 
      ('Fruit Fly', 'Kasarani Site', 142, ST_SetSRID(ST_Point(36.8219, -1.2921), 4326)),
      ('Tsetse Fly', 'Thika Road', 38, ST_SetSRID(ST_Point(36.8900, -1.2700), 4326)),
      ('Anopheles', 'Ruaraka Unit', 215, ST_SetSRID(ST_Point(36.7500, -1.3200), 4326));
    `);

    console.log("🌱 Database seeded successfully!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seed();