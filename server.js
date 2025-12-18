const express = require("express");
const jwt = require("jsonwebtoken");

const authMiddleware = require("./middlewares/authMiddleware");

const app = express();
const PORT = 3000;

// middleware bawaan express untuk baca JSON
app.use(express.json());



// REGISTER
app.post("/register", (req, res) => {
  const { username, password, role } = req.body;

  // simulasi simpan user (tanpa database dulu)
  res.json({
    message: "Register berhasil",
    data: {
      username,
      role
    }
  });
});

// LOGIN
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // simulasi login berhasil
  const token = jwt.sign(
    {
      username: username,
      role: "admin"
    },
    "SECRET_KEY",
    { expiresIn: "1h" }
  );

  res.json({
    message: "Login berhasil",
    token: token
  });
});

/* =========================
   ROUTE PROTECTED (BAGIAN B)
========================= */

app.get("/dashboard", authMiddleware, (req, res) => {
  res.json({
    message: "Akses dashboard berhasil",
    user: req.user
  });
});



app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
