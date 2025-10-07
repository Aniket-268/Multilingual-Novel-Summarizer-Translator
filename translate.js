// services/translate.js
// This file handles translation using multiple LibreTranslate endpoints.
// It tries the local Docker instance first (for unlimited translation),
// and falls back to public mirrors if needed.

async function translateText(text, sourceLang, targetLang) {
  console.log(`[Translate Input] Received Text Type: ${typeof text}, Length: ${text ? text.length : 'N/A'}`);

  // Prevent unnecessary API calls for empty or invalid text
  if (!text || typeof text !== "string" || text.trim().length === 0) {
    console.log("Translation skipped: Input text is empty.");
    return "";
  }

  const MIRROR_ENDPOINTS = [
    "http://localhost:8080/translate", // Local Docker instance
    "https://libretranslate.de/translate",
    "https://translate.argosopentech.com/translate",
    "https://translate.terraprint.co/translate",
    "https://translate.astian.org/translate",
  ];

  const apiKey = "";

  for (const endpoint of MIRROR_ENDPOINTS) {
    try {
      console.log(`Attempting translation via: ${endpoint}`);

      const response = await fetch(endpoint, {
        method: "POST",
        body: JSON.stringify({
          q: text,
          source: sourceLang,
          target: targetLang,
          format: "text",
          api_key: apiKey,
        }),
        headers: { "Content-Type": "application/json" },
      });

      if (response.ok) {
        const data = await response.json();
        console.log(`Translation successful using: ${endpoint}`);
        return data.translatedText;
      } else {
        const errorText = await response.text();
        const errorSummary =
          errorText.length > 200 ? errorText.substring(0, 200) + "..." : errorText;
        console.warn(
          `Attempt failed on ${endpoint}. Status: ${response.status}. Response: ${errorSummary}. Retrying...`
        );
        continue;
      }
    } catch (error) {
      console.warn(
        `Network failure connecting to ${endpoint}. Retrying with next mirror.`,
        error.message
      );
      continue;
    }
  }

  const errorMessage =
    "Translation failed: All local and public LibreTranslate mirrors are unavailable or rate-limiting.";
  console.error(errorMessage);
  throw new Error(errorMessage);
}

module.exports = translateText;
