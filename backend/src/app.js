// Express sozlamalari
const path = require("path");
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const jobRoutes = require("./routes/jobs");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

// API yo'llari
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api", (req, res) => res.status(404).json({ message: "Bunday yo'l yo'q" }));

// Frontend'ni ham shu serverdan beramiz: http://localhost:3000
app.use(express.static(path.join(__dirname, "../../frontend")));

app.use(errorHandler);

module.exports = app;
