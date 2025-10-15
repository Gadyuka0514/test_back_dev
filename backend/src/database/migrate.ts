import pool from "../config/database";

const migrations = `
  -- Drop tables if they exist
  DROP TABLE IF EXISTS bookings CASCADE;
  DROP TABLE IF EXISTS events CASCADE;
  DROP TABLE IF EXISTS users CASCADE;

  -- Create users table
  CREATE TABLE users (
    id VARCHAR(255) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );

  -- Create events table
  CREATE TABLE events (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    total_seats INT NOT NULL CHECK (total_seats > 0),
    start_date TIMESTAMP NOT NULL,
    end_date TIMESTAMP NOT NULL,
    description TEXT,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (end_date > start_date)
  );

  -- Create bookings table
  CREATE TABLE bookings (
    id SERIAL PRIMARY KEY,
    event_id INT NOT NULL,
    user_id VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE(event_id, user_id)
  );

  -- Create indexes for better query performance
  CREATE INDEX idx_bookings_event_id ON bookings(event_id);
  CREATE INDEX idx_bookings_user_id ON bookings(user_id);
  CREATE INDEX idx_events_start_date ON events(start_date);
  CREATE INDEX idx_events_end_date ON events(end_date);
`;

async function runMigrations(): Promise<void> {
  try {
    console.log("Running database migrations...");
    await pool.query(migrations);
    console.log("Migrations completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Migration error:", error);
    process.exit(1);
  }
}

runMigrations();
