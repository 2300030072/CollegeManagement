import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import facultyRoutes from "./routes/facultyRoutes.js";
import { protect } from "./middleware/authMiddleware.js";
import { departmentSummary, stats } from "./controllers/dashboardController.js";

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL?.split(",") || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.get("/api/health", (req, res) => res.json({ status: "ok", service: "college-management-api" }));
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/faculty", facultyRoutes);
app.get("/api/dashboard/stats", protect, stats);
app.get("/api/departments", protect, departmentSummary);
app.use((req, res) => res.status(404).json({ message: "Route not found." }));
app.use((error, req, res, next) => {
  console.error(error);
  if (error.code === 11000) return res.status(409).json({ message: `Duplicate value for: ${Object.keys(error.keyValue || {}).join(", ")}` });
  if (error.name === "ValidationError") return res.status(400).json({ message: Object.values(error.errors).map(e => e.message).join(", ") });
  if (error.name === "CastError") return res.status(400).json({ message: "Invalid record ID." });
  res.status(500).json({ message: process.env.NODE_ENV === "production" ? "Internal server error." : error.message });
});

const PORT = process.env.PORT || 3004;
connectDB().then(() => app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`)))
  .catch(error => { console.error("Startup failed:", error.message); process.exit(1); });
