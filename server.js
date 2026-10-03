require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
app.use(express.json({ limit: "15mb" }));
app.use(express.static(path.join(__dirname, "public")));

const MODEL = "gemini-2.5-flash";
const URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;

async function gemini(parts, json = false) {
  const res = await fetch(`${URL}?key=${process.env.GEMINI_API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: json ? { responseMimeType: "application/json" } : {},
    }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || "Gemini request failed");
  return data.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") || "";
}

const today = () => new Date().toISOString().slice(0, 10);

// Image in -> list of deadlines out
app.post("/api/extract", async (req, res) => {
  try {
    const { image, mime } = req.body;
    if (!image) return res.status(400).json({ error: "No image received." });
    const prompt = `Today is ${today()}. Read this image (notice, assignment sheet, poster, timetable or screenshot) and find every task, event or submission that has a date.
Return ONLY a JSON array. Each item: {"title": string, "date": "YYYY-MM-DD", "time": "HH:MM" or "", "details": short string}.
Resolve relative dates like "next Friday" using today's date. If the year is missing, use the next upcoming occurrence. If there are no deadlines, return [].`;
    const text = await gemini([{ text: prompt }, { inline_data: { mime_type: mime || "image/png", data: image } }], true);
    const deadlines = JSON.parse(text.replace(/```json|```/g, "").trim());
    res.json({ deadlines });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Chat about the saved deadlines
app.post("/api/chat", async (req, res) => {
  try {
    const { question, deadlines = [], history = [] } = req.body;
    const context = `You are Deadline Tracker's assistant. Today is ${today()}.
Answer briefly and only from the deadlines below. Mention dates and how many days are left. If something isn't listed, say so.
Deadlines: ${JSON.stringify(deadlines)}
Conversation so far: ${JSON.stringify(history.slice(-6))}
Question: ${question}`;
    const reply = await gemini([{ text: context }]);
    res.json({ reply });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Deadline Tracker running on http://localhost:${port}`));
