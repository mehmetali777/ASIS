const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "dist")));
app.post("/api/chat", async (req, res) => {
  const message = String(req.body?.message || "").trim();
  if (!message) return res.status(400).json({ error: "Mesaj boş olamaz." });
  if (!process.env.GROQ_API_KEY) return res.json({ reply: "Groq API anahtarı henüz sunucu ayarlarına eklenmemiş. Render ortam değişkenlerinden GROQ_API_KEY ekleyin." });
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: process.env.GROQ_MODEL || "llama-3.3-70b-versatile", messages: [{ role: "system", content: "Sen A.S.I.S. adlı, Türkçe konuşan, yardımsever ve güvenli bir kişisel yapay zekâ asistanısın." }, { role: "user", content: message }] })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: data.error?.message || "Yapay zekâ servisine ulaşılamadı." });
    res.json({ reply: data.choices?.[0]?.message?.content || "Yanıt alınamadı." });
  } catch { res.status(500).json({ error: "Sunucu hatası." }); }
});
app.get("*", (req,res)=>res.sendFile(path.join(__dirname,"..","dist","index.html")));
const port = process.env.PORT || 3000;
app.listen(port, ()=>console.log(`A.S.I.S. listening on ${port}`));
