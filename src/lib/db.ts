import { Pool } from "pg";

export const pool = new Pool({
  connectionString: process.env.NOTE_DB_URL,
});