const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

function makeToken(user) {
  return jwt.sign(
    { id: user.id, name: user.name, email: user.email },
    process.env.JWT_SECRET || "dev-secret",
    { expiresIn: "7d" }
  );
}

// POST /api/auth/register
exports.register = (req, res) => {
  const name = (req.body.name || "").trim();
  const email = (req.body.email || "").trim().toLowerCase();
  const password = req.body.password || "";

  if (name.length < 2) return res.status(400).json({ message: "Ismingizni kiriting" });
  if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ message: "Email noto'g'ri" });
  if (password.length < 6) return res.status(400).json({ message: "Parol kamida 6 ta belgi bo'lsin" });

  const exists = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
  if (exists) return res.status(409).json({ message: "Bu email bilan allaqachon ro'yxatdan o'tilgan" });

  const hash = bcrypt.hashSync(password, 10);
  const info = db
    .prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)")
    .run(name, email, hash);

  const user = { id: info.lastInsertRowid, name, email };
  res.status(201).json({ token: makeToken(user), user });
};

// POST /api/auth/login
exports.login = (req, res) => {
  const email = (req.body.email || "").trim().toLowerCase();
  const password = req.body.password || "";

  const row = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!row || !bcrypt.compareSync(password, row.password)) {
    return res.status(401).json({ message: "Email yoki parol noto'g'ri" });
  }

  const user = { id: row.id, name: row.name, email: row.email };
  res.json({ token: makeToken(user), user });
};
