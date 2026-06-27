// test-db.js
const pool = require("./lib/database.js"); // pastikan path sesuai

async function test() {
  try {
    const [rows] = await pool.execute("SELECT 1+1 AS result");
    console.log("DB connected! Result:", rows);
  } catch (err) {
    console.error("DB connection failed:", err);
  }
}

test();
