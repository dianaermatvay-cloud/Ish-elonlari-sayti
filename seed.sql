-- Test ma'lumotlari (baza bo'sh bo'lsa, bir marta qo'shiladi)
INSERT INTO jobs (title, company, city, type, category, salary_min, salary_max, description, requirements, color, created_at) VALUES
('Frontend Developer', 'Google Uzbekistan', 'Toshkent', 'Ofisda', 'IT', 10, 15,
 'Zamonaviy veb-ilovalar yaratish jamoasiga qo''shiling. Siz foydalanuvchilar uchun tez va qulay interfeyslar ishlab chiqasiz.',
 'HTML, CSS, JavaScript bilan ishlash tajribasi
React yoki Vue bilimi afzallik
Git bilan ishlay olish
Jamoada ishlash qobiliyati', '#4285f4', datetime('now')),
('UI/UX Designer', 'Figma', 'Toshkent', 'Masofaviy', 'Dizayn', 7, 12,
 'Mahsulot interfeyslarini loyihalash, prototip yaratish va foydalanuvchi tadqiqotlarini o''tkazish.',
 'Figma''da professional ishlash
Portfolio mavjudligi
UX tadqiqot asoslari
Ingliz tili (o''rta)', '#1e1e1e', datetime('now', '-1 minutes')),
('Backend Developer', 'IT Solutions', 'Samarqand', 'Ofisda', 'IT', 8, 14,
 'Node.js asosida API va ma''lumotlar bazasi bilan ishlaydigan server qismini rivojlantirish.',
 'Node.js va Express
SQL bazalari bilan tajriba
REST API tushunchasi
Test yozish ko''nikmasi', '#6a3df0', datetime('now', '-2 minutes')),
('Grafik dizayner', 'Creative Lab', 'Namangan', 'Masofaviy', 'Dizayn', 5, 8,
 'Brend materiallari, bannerlar va ijtimoiy tarmoq uchun grafik kontent tayyorlash.',
 'Photoshop, Illustrator
Kompozitsiya va rang bilimi
Portfolio
Muddatga rioya qilish', '#f97316', datetime('now', '-3 days')),
('Marketing menejer', 'Uzum Market', 'Toshkent', 'Ofisda', 'Marketing', 6, 10,
 'Reklama kampaniyalarini rejalashtirish, ijtimoiy tarmoqlarni yuritish va natijalarni tahlil qilish.',
 'SMM va target reklama tajribasi
Analitika vositalari bilimi
Ijodiy fikrlash
Muloqot qobiliyati', '#7c3aed', datetime('now', '-20 days')),
('Sotuv bo''yicha mutaxassis', 'Korzinka', 'Buxoro', 'Ofisda', 'Savdo', 4, 7,
 'Mijozlar bilan ishlash, sotuv rejasini bajarish va mahsulotlarni taqdim etish.',
 'Muloqotga ochiqlik
Sotuv tajribasi afzallik
Mas''uliyatlilik
To''liq ish kuni', '#e11d48', datetime('now', '-21 days')),
('Buxgalter', 'Hamkorbank', 'Toshkent', 'Ofisda', 'Buxgalteriya', 6, 9,
 'Hisob-kitob yuritish, hisobotlar tayyorlash va soliq hujjatlari bilan ishlash.',
 '1C dasturi bilimi
Soliq qonunchiligi tushunchasi
Diqqatlilik
Oliy ma''lumot', '#0891b2', datetime('now', '-22 days')),
('Ingliz tili o''qituvchisi', 'Cambridge Center', 'Samarqand', 'Ofisda', 'Ta''lim', 5, 9,
 'Turli yoshdagi o''quvchilarga ingliz tilini o''rgatish va darslarni rejalashtirish.',
 'IELTS 6.5+ yoki shunga teng
O''qitish tajribasi
Sabr-toqat
Zamonaviy metodikalar bilimi', '#16a34a', datetime('now', '-23 days')),
('Mobil dasturchi', 'Click', 'Toshkent', 'Gibrid', 'IT', 12, 20,
 'Android va iOS ilovalarini ishlab chiqish va qo''llab-quvvatlash.',
 'Flutter yoki React Native
API bilan integratsiya
Git
Kod sifatiga e''tibor', '#0ea5e9', datetime('now', '-24 days'));
