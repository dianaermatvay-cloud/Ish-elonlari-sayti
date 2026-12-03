const db = require("../config/db");

const COLORS = ["#6a3df0", "#0ea5e9", "#16a34a", "#f97316", "#e11d48", "#0891b2", "#7c3aed"];

// Bazadagi qatorni frontend kutgan ko'rinishga o'tkazadi
function format(row) {
  return { ...row, requirements: row.requirements ? row.requirements.split("\n").filter(Boolean) : [] };
}

// 7 kun ichida qo'shilgan e'lon "Yangi" hisoblanadi
const SELECT_JOB = `
  SELECT *, CASE WHEN created_at >= datetime('now', '-7 days') THEN 1 ELSE 0 END AS is_new
  FROM jobs`;

// GET /api/jobs?search=&city=&category=
exports.list = (req, res) => {
  const { search, city, category } = req.query;
  let sql = SELECT_JOB + " WHERE 1 = 1";
  const params = [];

  if (search) {
    sql += " AND (title LIKE ? OR company LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }
  if (city) {
    sql += " AND city = ?";
    params.push(city);
  }
  if (category && category !== "Barchasi") {
    sql += " AND category = ?";
    params.push(category);
  }
  sql += " ORDER BY created_at DESC, id ASC";

  res.json(db.prepare(sql).all(...params).map(format));
};

// GET /api/jobs/:id
exports.getOne = (req, res) => {
  const row = db.prepare(SELECT_JOB + " WHERE id = ?").get(req.params.id);
  if (!row) return res.status(404).json({ message: "E'lon topilmadi" });
  res.json(format(row));
};

// POST /api/jobs  (faqat tizimga kirganlar)
exports.create = (req, res) => {
  const b = req.body;
  const title = (b.title || "").trim();
  const company = (b.company || "").trim();
  const description = (b.description || "").trim();

  if (!title || !company || !description) {
    return res.status(400).json({ message: "Lavozim, kompaniya va tavsifni to'ldiring" });
  }

  const salaryMin = b.salary_min ? Number(b.salary_min) : null;
  const salaryMax = b.salary_max ? Number(b.salary_max) : null;
  if ((salaryMin !== null && isNaN(salaryMin)) || (salaryMax !== null && isNaN(salaryMax))) {
    return res.status(400).json({ message: "Maosh raqam bo'lishi kerak" });
  }
  if (salaryMin !== null && salaryMax !== null && salaryMin > salaryMax) {
    return res.status(400).json({ message: "Maosh 'dan' qiymati 'gacha'dan katta bo'lmasin" });
  }

  const color = COLORS[company.length % COLORS.length];
  const info = db
    .prepare(
      `INSERT INTO jobs (user_id, title, company, city, type, category, salary_min, salary_max, description, requirements, color)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      req.user.id, title, company,
      b.city || "Toshkent", b.type || "Ofisda", b.category || "Boshqa",
      salaryMin, salaryMax, description, (b.requirements || "").trim(), color
    );

  const row = db.prepare(SELECT_JOB + " WHERE id = ?").get(info.lastInsertRowid);
  res.status(201).json(format(row));
};
