import express from "express";
import { generateWithOllama } from "../services/ollama.js";
import { extractJSON } from "../utils/extractJson.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt required" });
  }

  try {
    const raw = await generateWithOllama(prompt);
    const json = extractJSON(raw);

    if (!json) {
      return res.status(500).json({
        error: "Invalid AI output",
        raw
      });
    }

    res.json({ response: json });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI generation failed" });
  }
});

export default router;
