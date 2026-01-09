const express = require("express");
const pool = require("./db/client");

const app = express();
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/users-test", async (req, res, next) => {
  try {
    const result = await pool.query("SELECT * FROM users ORDER BY id;");
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

const authRoutes = require("./routes/auth");
app.use(authRoutes);

module.exports = app;
