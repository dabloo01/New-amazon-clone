import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

// Optional: test connection
pool.connect()
  .then(() => console.log("✅ Connected to Neon DB"))
  .catch((err) => console.error("❌ Neon DB connection error:", err.message));