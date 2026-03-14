import express from "express";
import { db } from "../db.js";
const router = express.Router();

// POST: Save a new mood with English AI Response
router.post("/", async (req, res) => {
  const { username, mood } = req.body;

  // English AI logic based on keywords
  let aiResponse = "";
  const lowerMood = mood.toLowerCase();

  if (lowerMood.includes("sad") || lowerMood.includes("tired") || lowerMood.includes("malungkot") || lowerMood.includes("pagod")) {
    aiResponse = `Hang in there, ${username}. I'm here to listen. Remember that it's okay to have bad days, and things will get better.`;
  } else if (lowerMood.includes("happy") || lowerMood.includes("great") || lowerMood.includes("masaya") || lowerMood.includes("excited")) {
    aiResponse = `That's wonderful to hear, ${username}! I'm so glad you're having a great day. Keep that positive energy going!`;
  } else if (lowerMood.includes("angry") || lowerMood.includes("stressed") || lowerMood.includes("frustrated")) {
    aiResponse = `I understand that you're feeling stressed, ${username}. Take a deep breath and take things one step at a time. You've got this!`;
  } else {
    aiResponse = `Thank you for sharing how you feel, ${username}. Every emotion you have is valid and important.`;
  }

  try {
    const query = "INSERT INTO moods (username, mood, ai_response) VALUES (?, ?, ?)";
    await db.query(query, [username, mood, aiResponse]);
    
    res.status(201).json({ 
      message: "Mood posted successfully!", 
      ai_reply: aiResponse 
    });
  } catch (err) {
    console.error("❌ SQL Error:", err.message);
    res.status(500).json({ error: "Failed to save mood" });
  }
});

// GET: Fetch all moods
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM moods ORDER BY created_at DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch moods" });
  }
});

export default router;