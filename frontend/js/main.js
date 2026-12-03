// ===== IshHub — umumiy funksiyalar (hamma sahifada ishlaydi) =====

// ---- Ikonkalar (SVG yo'llari) ----
const ICONS = {
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/>',
  building: '<path d="M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17"/><path d="M15 9h4a1 1 0 0 1 1 1v11"/><path d="M8 7h3M8 11h3M8 15h3M3 21h18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10 21h4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  play: '<path d="M8 5l11 7-11 7z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',
  megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h3l8 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M19 9a4 4 0 0 1 0 6"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.5-2.5H17a4 4 0 0 0 4-4c0-5-4-9.5-9-9.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2l2.5 11h11L21 7H6"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
  dots: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',
  moon: '<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>',
  crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 21h8M10 17h4"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c3 0 5 1.5 5 5"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  money: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
  telegram: '<path d="M21 4L3 11l6 2 2 6 3-4 5 3z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 8h.01M12 17v-6M12 13a3 3 0 0 1 6 0v4"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>',
  heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
};

function icon(name, size = 18) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
}

// ---- Yordamchi funksiyalar ----
function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function toast(text) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = text;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2600);
}

function getUser() {
  try { return JSON.parse(localStorage.getItem("user")); } catch (e) { return null; }
}
function logout() {
  localStorage.removeItem("user");
  localStorage.removeItem("token");
  location.href = "index.html";
}
function param(name) {
  return new URLSearchParams(location.search).get(name);
}

const CATEGORIES = [
  { name: "Barchasi", icon: "grid", label: "Barchasi" },
  { name: "IT", icon: "code", label: "IT & Dasturlash" },
  { name: "Marketing", icon: "megaphone", label: "Marketing" },
  { name: "Dizayn", icon: "palette", label: "Dizayn" },
  { name: "Savdo", icon: "cart", label: "Savdo" },
  { name: "Buxgalteriya", icon: "calc", label: "Buxgalteriya" },
  { name: "Ta'lim", icon: "cap", label: "Ta'lim" },
  { name: "Boshqa", icon: "dots", label: "Boshqa" },
];
const CITIES = ["Toshkent", "Samarqand", "Buxoro", "Namangan", "Andijon", "Farg'ona", "Nukus"];

function salaryText(j) {
  if (j.salary_min && j.salary_max) return `${j.salary_min} – ${j.salary_max} mln so'm`;
  return "Kelishiladi";
}

// ---- E'lon kartasi ----
function jobCard(j) {
  return `
  <article class="job-card glass">
    ${j.is_new ? '<span class="tag-new">Yangi</span>' : ""}
    <div class="job-top">
      <div class="logo-box" style="background:${esc(j.color || "#6a3df0")}">${esc(j.company.charAt(0))}</div>
      <div>
        <h3>${esc(j.title)}</h3>
        <small>${esc(j.company)}</small>
      </div>
    </div>
    <div class="job-loc">${icon("pin", 14)} ${esc(j.city)}, ${esc(j.type)}</div>
    <div class="job-bottom">
      <span class="salary">${icon("briefcase", 15)} ${salaryText(j)}</span>
      <a class="more" href="job.html?id=${j.id}">Batafsil ${icon("arrow", 14)}</a>
    </div>
  </article>`;
}

// ---- Sidebar va topbar (har sahifada bir xil) ----
function initLayout() {
  const page = document.body.dataset.page;

  if (localStorage.getItem("dark") === "1") document.body.classList.add("dark");

  const nav = [
    ["index.html", "home", "Bosh sahifa", "home"],
    ["jobs.html", "briefcase", "Ishlar", "jobs"],
    ["companies.html", "building", "Kompaniyalar", "companies"],
    ["post-job.html", "plus", "E'lon joylash", "post"],
    ["about.html", "info", "Biz haqimizda", "about"],
    ["about.html#aloqa", "phone", "Aloqa", "contact"],
  ];

  document.getElementById("sidebar").innerHTML = `
    <a class="brand" href="index.html">
      <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
        <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a2fe0"/><stop offset="1" stop-color="#a07bff"/></linearGradient></defs>
        <path d="M12 8 L38 24 L12 40 Z" fill="url(#lg)" stroke="url(#lg)" stroke-width="8" stroke-linejoin="round"/>
        <path d="M20 19 L29 24 L20 29 Z" fill="#fff"/>
      </svg>
      <b>IshHub</b>
      <small>Top imkoniyatlar<br>birdan!</small>
    </a>
    <nav class="nav">
      ${nav.map(n => `<a href="${n[0]}" class="${n[3] === page ? "active" : ""}">${icon(n[1], 18)} ${n[2]}</a>`).join("")}
    </nav>
    <div class="premium">
      <div class="crown">${icon("crown", 20)}</div>
      <b>Premium<br>imkoniyatlar</b>
      <p>Ko'proq imkoniyat<br>va afzalliklar!</p>
      <button id="premiumBtn">Obuna bo'lish ${icon("arrow", 13)}</button>
    </div>
    <div class="dark-toggle">
      <span>${icon("moon", 15)} Qorong'i rejim</span>
      <button class="switch" id="darkSwitch" aria-label="Qorong'i rejim"></button>
    </div>
    <div class="socials">
      <a href="#" aria-label="Telegram">${icon("telegram", 17)}</a>
      <a href="#" aria-label="Instagram">${icon("instagram", 17)}</a>
      <a href="#" aria-label="LinkedIn">${icon("linkedin", 17)}</a>
      <a href="#" aria-label="YouTube">${icon("youtube", 17)}</a>
    </div>`;

  const user = getUser();
  document.getElementById("topbar").innerHTML = `
    <label class="search">
      ${icon("search", 20)}
      <input id="searchInput" type="text" placeholder="Qanday ish qidiryapsiz?" value="${esc(param("search") || "")}">
    </label>
    <div class="city">
      ${icon("pin", 16)}
      <select id="citySelect">
        ${CITIES.map(c => `<option ${c === (param("city") || "Toshkent") ? "selected" : ""}>${c}</option>`).join("")}
      </select>
    </div>
    <button class="bell" id="bellBtn" aria-label="Bildirishnoma">${icon("bell", 19)}<i></i></button>
    ${user
      ? `<div class="user-chip">${esc(user.name)} <button id="logoutBtn">Chiqish</button></div>`
      : `<a class="btn btn-primary" href="login.html">Kirish / Ro'yxatdan o'tish ${icon("arrow", 17)}</a>`}`;

  // Hodisalar
  document.getElementById("darkSwitch").onclick = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("dark", document.body.classList.contains("dark") ? "1" : "0");
  };
  document.getElementById("premiumBtn").onclick = () => toast("Premium tez orada ishga tushadi");
  document.getElementById("bellBtn").onclick = () => toast("Yangi bildirishnomalar yo'q");
  document.getElementById("searchInput").addEventListener("keydown", e => {
    if (e.key === "Enter") location.href = "jobs.html?search=" + encodeURIComponent(e.target.value.trim());
  });
  document.getElementById("citySelect").onchange = e => {
    location.href = "jobs.html?city=" + encodeURIComponent(e.target.value);
  };
  const lo = document.getElementById("logoutBtn");
  if (lo) lo.onclick = logout;
}

document.addEventListener("DOMContentLoaded", initLayout);

// ===== Bosh sahifa mantig'i =====
async function initHome() {
  // Kategoriyalar
  const catBox = document.getElementById("cats");
  let current = "Barchasi";
  const drawCats = () => {
    catBox.innerHTML = CATEGORIES.map(c =>
      `<button class="cat ${c.name === current ? "active" : ""}" data-cat="${esc(c.name)}">${icon(c.icon, 20)}<span>${c.label}</span></button>`
    ).join("");
    catBox.querySelectorAll(".cat").forEach(b => b.onclick = () => {
      current = b.dataset.cat;
      drawCats();
      drawJobs();
    });
  };

  // Mashhur e'lonlar
  const box = document.getElementById("popularJobs");
  const drawJobs = async () => {
    const jobs = await Api.getJobs(current === "Barchasi" ? {} : { category: current });
    const list = jobs.slice(0, 3);
    box.innerHTML = list.length
      ? list.map(jobCard).join("")
      : `<div class="empty glass" style="grid-column:1/-1">Bu kategoriyada hozircha e'lon yo'q</div>`;
  };

  drawCats();
  drawJobs();
}
