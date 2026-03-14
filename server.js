import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import moodRoutes from "./routes/moods.js"; 

dotenv.config();

const app = express();

// 1. CORS Configuration
app.use(cors()); 

// 2. Middleware para sa JSON data
app.use(express.json());

// 3. Routes
app.use("/api/moods", moodRoutes);

// --- PART 4: SYSTEM HEALTH CHECK ---
// Idagdag mo ito rito:
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    message: "API running"
  });
});
// -----------------------------------

// Root route
app.get("/", (req, res) => {
  res.send("Backend is running and ready for Port 3307!");
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`🚀 Server is flying on http://localhost:${PORT}`);
});