const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  // Ambil header Authorization
  const authHeader = req.headers.authorization;

  // Jika tidak ada token
  if (!authHeader) {
    return res.status(401).json({
      message: "Token tidak ditemukan"
    });
  }

  // Format: Bearer TOKEN
  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, "SECRET_KEY");

    // Simpan data user ke request
    req.user = decoded;

    next(); // lanjut ke controller
  } catch (error) {
    res.status(401).json({
      message: "Token tidak valid"
    });
  }
};
