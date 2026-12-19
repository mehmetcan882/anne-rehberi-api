import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).json({ error: "GEMINI_API_KEY eksik" });

  const message = req.body?.message || "Merhaba";
  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: message }] }]
      })
    }
  );
  const data = await r.json();
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Yanıt alınamadı";
  res.json({ reply });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Listening on", port));
