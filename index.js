const express = require('express');
const summarizeText = require('./services/summarize');
const translateText = require('./services/translate');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

// =====================
// Translate Endpoint
// =====================
app.post('/translate', async (req, res) => {
  const { text, source, target } = req.body;
  if (!text || text.trim() === "") {
    return res.status(400).json({ error: "Empty input text" });
  }

  try {
    const translatedText = await translateText(text, source, target);
    // Send translation as string
    res.json({ translation: translatedText });
  } catch (err) {
    console.error("Translation failed:", err.message);
    res.status(500).json({ error: "Translation failed" });
  }
});

// =====================
// Summarize English Text
// =====================
app.post('/summarize', async (req, res) => {
  const { text } = req.body;
  if (!text || text.trim() === "") {
    return res.status(400).json({ error: "Empty input text" });
  }

  try {
    const summary = await summarizeText(text);
    res.json({ summary });
  } catch (err) {
    console.error("Summarization failed:", err.message);
    res.status(500).json({ error: "Summarization failed" });
  }
});

// =====================
// Summarize Foreign Text (Translate → English → Summarize)
// =====================
app.post('/summarizeForeign', async (req, res) => {
  const { text, sourceLang } = req.body;
  if (!text || text.trim() === "") {
    return res.status(400).json({ error: "Empty input text" });
  }

  try {
    // 1️⃣ Translate to English
    const englishText = await translateText(text, sourceLang, "en");

    // 2️⃣ Summarize
    const summary = await summarizeText(englishText);

    // 3️⃣ Return English summary
    res.json({ summary });
  } catch (err) {
    console.error("Foreign summarization failed:", err.message);
    res.status(500).json({ error: "Foreign summarization failed" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`App is listening on port ${PORT}`);
});
