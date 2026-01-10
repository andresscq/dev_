const { Pool } = require("pg");

const pool = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
});

pool
  .query("SELECT NOW()")
  .then((res) => console.log("✅ PostgreSQL conectado:", res.rows[0]))
  .catch((err) => console.error("❌ Error PostgreSQL", err));

module.exports = pool; // 🔴 ESTO ES CLAVE
