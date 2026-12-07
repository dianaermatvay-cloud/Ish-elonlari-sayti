-- IshHub ma'lumotlar bazasi tuzilmasi (Laylo)
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT NOT NULL,
  email      TEXT NOT NULL UNIQUE,
  password   TEXT NOT NULL,                       -- hash holida saqlanadi
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS jobs (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id      INTEGER REFERENCES users(id) ON DELETE SET NULL,
  title        TEXT NOT NULL,
  company      TEXT NOT NULL,
  city         TEXT NOT NULL,
  type         TEXT NOT NULL DEFAULT 'Ofisda',    -- Ofisda / Masofaviy / Gibrid
  category     TEXT NOT NULL,                     -- IT, Marketing, Dizayn, ...
  salary_min   INTEGER,                           -- mln so'mda
  salary_max   INTEGER,
  description  TEXT NOT NULL,
  requirements TEXT NOT NULL DEFAULT '',          -- har bir talab yangi qatorda
  color        TEXT NOT NULL DEFAULT '#6a3df0',   -- logotip rangi
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_jobs_category ON jobs(category);
CREATE INDEX IF NOT EXISTS idx_jobs_city     ON jobs(city);
CREATE INDEX IF NOT EXISTS idx_jobs_created  ON jobs(created_at);
