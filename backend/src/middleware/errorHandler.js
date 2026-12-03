// Kutilmagan xatolarni ushlaydi
module.exports = function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(500).json({ message: "Serverda xatolik yuz berdi" });
};
