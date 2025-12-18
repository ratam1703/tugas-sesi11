const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const users = require("../data/users");

const router = express.Router();

/**
 * REGISTER
 */
router.post("/register", async (req, res) => {
  const { username, password, role } = req.body;

  // validasi sederhana
  if (!username || !password || !role) {
    return res.status(400).json({ message: "Data tidak lengkap" });
  }

  // cek user sudah ada
  const existingUser = users.find(u => u.username === username);
  if (existingUser) {
    return res.status(400).json({ message: "Username sudah digunakan" });
  }

  // hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  users.push({
    username,
    password: hashedPassword,
    role
  });

  res.json({ message: "Register berhasil" });
});

/**
 * LOGIN
 */
router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = users.find(u => u.username === username);
  if (!user) {
    return res.status(401).json({ message: "Username atau password salah" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Username atau password salah" });
  }

  const token = jwt.sign(
    {
      username: user.username,
      role: user.role
    },
    "SECRET_KEY",
    { expiresIn: "1h" }
  );

  res.json({ token });
});

module.exports = router;
