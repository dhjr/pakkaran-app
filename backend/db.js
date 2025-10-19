import dotenv from "dotenv";
import pkg from "pg";
dotenv.config();

// pool is postgresql db connector
const { Pool } = pkg;
console.log("DB_USER:", process.env.DB_USER);
console.log(
  "DB_PASSWORD:",
  typeof process.env.DB_PASSWORD,
  process.env.DB_PASSWORD
);

export const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD + "",
  database: process.env.DB_NAME,
  max: 10, // max no of connections
  idleTimeoutMillis: 30000,
});

pool.on("error", (err) => {
  console.error("Unexpected error on idle client", err);
  process.exit(-1);
});
