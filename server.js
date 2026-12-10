// Serverni ishga tushirish
require("dotenv").config();
const app = require("./src/app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`IshHub ishga tushdi: http://localhost:${PORT}`);
});
