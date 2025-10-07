// services/summarize.js
const axios = require("axios");
require("dotenv").config();

async function summarizeText(text) {
  try {
    // Ensure text is not empty
    if (!text || typeof text !== "string" || text.trim().length === 0) {
      console.warn("Summarization skipped: Input text is empty.");
      return "";
    }

    const data = {
      inputs: text,
      parameters: { max_length: 200, min_length: 30 },
    };

    const config = {
      method: "post",
      url: "https://api-inference.huggingface.co/models/sshleifer/distilbart-cnn-12-6",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.HUGGING_FACE_API_TOKEN}`,
      },
      data,
      timeout: 15000, // 15 seconds max
    };

    const response = await axios.request(config);
    console.log("Summarize API raw response:", response.data);

    // Return summary safely
    if (Array.isArray(response.data) && response.data[0]?.summary_text) {
      return response.data[0].summary_text;
    } else if (response.data.summary_text) {
      return response.data.summary_text;
    } else {
      console.warn("Unexpected summarize response shape:", response.data);
      return "Error: Could not generate summary.";
    }
  } catch (error) {
    console.error("Summarization failed:", error.message);
    return "Error: Summarization service unavailable or timed out.";
  }
}

module.exports = summarizeText;
