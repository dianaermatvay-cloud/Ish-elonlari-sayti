const router = require("express").Router();
const c = require("../controllers/jobController");
const auth = require("../middleware/auth");

router.get("/", c.list);
router.get("/:id", c.getOne);
router.post("/", auth, c.create); // e'lon joylash uchun login kerak

module.exports = router;
