// SQLite bazasiga ulanish. Jadvallar va test ma'lumotlari database/ papkasidan olinadi.
const fs = require("fs");
const path = require("path");
const Database = require("better-sqlite3");

const DB_DIR = path.join(__dirname, "../../../database");
const db = new Database(path.join(DB_DIR, "jobs.db"));

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

// 1) Jadvallarni yaratish (agar yo'q bo'lsa)
db.exec(fs.readFileSync(path.join(DB_DIR, "schema.sql"), "utf8"));

// 2) Baza bo'sh bo'lsa, test e'lonlarini qo'shish
const { count } = db.prepare("SELECT COUNT(*) AS count FROM jobs").get();
if (count === 0) {
  db.exec(fs.readFileSync(path.join(DB_DIR, "seed.sql"), "utf8"));
  console.log("Test e'lonlari qo'shildi");
}

module.exports = db;
