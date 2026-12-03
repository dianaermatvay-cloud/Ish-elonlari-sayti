// ===== Backend bilan aloqa =====
// Backend ishlamasa, demo ma'lumotlar ko'rsatiladi (dizaynni ko'rish uchun).
const API_URL = "http://localhost:3000/api";

const DEMO_JOBS = [
  { id: 1, title: "Frontend Developer", company: "Google Uzbekistan", city: "Toshkent", type: "Ofisda", category: "IT", salary_min: 10, salary_max: 15, color: "#4285f4", is_new: 1,
    description: "Zamonaviy veb-ilovalar yaratish jamoasiga qo'shiling. Siz foydalanuvchilar uchun tez va qulay interfeyslar ishlab chiqasiz.",
    requirements: ["HTML, CSS, JavaScript bilan ishlash tajribasi", "React yoki Vue bilimi afzallik", "Git bilan ishlay olish", "Jamoada ishlash qobiliyati"] },
  { id: 2, title: "UI/UX Designer", company: "Figma", city: "Toshkent", type: "Masofaviy", category: "Dizayn", salary_min: 7, salary_max: 12, color: "#1e1e1e", is_new: 1,
    description: "Mahsulot interfeyslarini loyihalash, prototip yaratish va foydalanuvchi tadqiqotlarini o'tkazish.",
    requirements: ["Figma'da professional ishlash", "Portfolio mavjudligi", "UX tadqiqot asoslari", "Ingliz tili (o'rta)"] },
  { id: 3, title: "Backend Developer", company: "IT Solutions", city: "Samarqand", type: "Ofisda", category: "IT", salary_min: 8, salary_max: 14, color: "#6a3df0", is_new: 1,
    description: "Node.js asosida API va ma'lumotlar bazasi bilan ishlaydigan server qismini rivojlantirish.",
    requirements: ["Node.js va Express", "SQL bazalari bilan tajriba", "REST API tushunchasi", "Test yozish ko'nikmasi"] },
  { id: 4, title: "Marketing Menejer", company: "Uzum Market", city: "Toshkent", type: "Ofisda", category: "Marketing", salary_min: 6, salary_max: 10, color: "#7c3aed", is_new: 0,
    description: "Reklama kampaniyalarini rejalashtirish, ijtimoiy tarmoqlarni yuritish va natijalarni tahlil qilish.",
    requirements: ["SMM va target reklama tajribasi", "Analitika vositalari bilimi", "Ijodiy fikrlash", "Muloqot qobiliyati"] },
  { id: 5, title: "Sotuv bo'yicha mutaxassis", company: "Korzinka", city: "Buxoro", type: "Ofisda", category: "Savdo", salary_min: 4, salary_max: 7, color: "#e11d48", is_new: 0,
    description: "Mijozlar bilan ishlash, sotuv rejasini bajarish va mahsulotlarni taqdim etish.",
    requirements: ["Muloqotga ochiqlik", "Sotuv tajribasi afzallik", "Mas'uliyatlilik", "To'liq ish kuni"] },
  { id: 6, title: "Buxgalter", company: "Hamkorbank", city: "Toshkent", type: "Ofisda", category: "Buxgalteriya", salary_min: 6, salary_max: 9, color: "#0891b2", is_new: 0,
    description: "Hisob-kitob yuritish, hisobotlar tayyorlash va soliq hujjatlari bilan ishlash.",
    requirements: ["1C dasturi bilimi", "Soliq qonunchiligi tushunchasi", "Diqqatlilik", "Oliy ma'lumot"] },
  { id: 7, title: "Ingliz tili o'qituvchisi", company: "Cambridge Center", city: "Samarqand", type: "Ofisda", category: "Ta'lim", salary_min: 5, salary_max: 9, color: "#16a34a", is_new: 0,
    description: "Turli yoshdagi o'quvchilarga ingliz tilini o'rgatish va darslarni rejalashtirish.",
    requirements: ["IELTS 6.5+ yoki shunga teng", "O'qitish tajribasi", "Sabr-toqat", "Zamonaviy metodikalar bilimi"] },
  { id: 8, title: "Grafik dizayner", company: "Creative Lab", city: "Namangan", type: "Masofaviy", category: "Dizayn", salary_min: 5, salary_max: 8, color: "#f97316", is_new: 1,
    description: "Brend materiallari, bannerlar va ijtimoiy tarmoq uchun grafik kontent tayyorlash.",
    requirements: ["Photoshop, Illustrator", "Kompozitsiya va rang bilimi", "Portfolio", "Muddatga rioya qilish"] },
  { id: 9, title: "Mobil dasturchi", company: "Click", city: "Toshkent", type: "Gibrid", category: "IT", salary_min: 12, salary_max: 20, color: "#0ea5e9", is_new: 0,
    description: "Android va iOS ilovalarini ishlab chiqish va qo'llab-quvvatlash.",
    requirements: ["Flutter yoki React Native", "API bilan integratsiya", "Git", "Kod sifatiga e'tibor"] },
];

const Api = {
  async getJobs(params = {}) {
    const q = new URLSearchParams(params).toString();
    try {
      const res = await fetch(`${API_URL}/jobs${q ? "?" + q : ""}`);
      if (!res.ok) throw new Error("server xatosi");
      return await res.json();
    } catch (e) {
      // Demo rejim: backend yo'q bo'lsa
      let list = [...DEMO_JOBS];
      if (params.category && params.category !== "Barchasi") list = list.filter(j => j.category === params.category);
      if (params.city) list = list.filter(j => j.city === params.city);
      if (params.search) {
        const s = params.search.toLowerCase();
        list = list.filter(j => (j.title + j.company).toLowerCase().includes(s));
      }
      return list;
    }
  },

  async getJob(id) {
    try {
      const res = await fetch(`${API_URL}/jobs/${id}`);
      if (!res.ok) throw new Error();
      return await res.json();
    } catch (e) {
      return DEMO_JOBS.find(j => j.id == id) || null;
    }
  },

  async createJob(data) {
    const res = await fetch(`${API_URL}/jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + (localStorage.getItem("token") || "") },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error((await res.json()).message || "Xatolik");
    return res.json();
  },

  async login(email, password) {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Kirishda xatolik");
    return data;
  },

  async register(name, email, password) {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || "Ro'yxatdan o'tishda xatolik");
    return data;
  },
};
