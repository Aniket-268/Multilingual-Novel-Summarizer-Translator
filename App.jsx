import React, { useState } from "react";
import axios from "axios";

export default function TranslatorSummarizer() {
  const [inputLang, setInputLang] = useState("en");
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [summaryText, setSummaryText] = useState("");
  const [loadingTranslate, setLoadingTranslate] = useState(false);
  const [loadingSummarize, setLoadingSummarize] = useState(false);
  const [error, setError] = useState("");

  // Handle file upload (read .txt file content)
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type === "text/plain") {
      const reader = new FileReader();
      reader.onload = (e) => {
        setInputText(e.target.result);
      };
      reader.readAsText(file);
    } else {
      setError("Please upload a valid .txt file");
    }
  };

  // Translate function
  const handleTranslate = async () => {
    if (!inputText.trim()) return;
    setLoadingTranslate(true);
    setError("");
    try {
      const response = await axios.post("http://localhost:3000/translate", {
        text: inputText,
        source: inputLang,
        target: "en",
      });

      const translated =
        typeof response.data === "string"
          ? response.data
          : response.data.translation || "";

      setTranslatedText(translated);
      setSummaryText("");
    } catch (err) {
      setError("Translation failed. Check backend connection.");
      console.error("Translation error:", err.message);
    } finally {
      setLoadingTranslate(false);
    }
  };

  // Summarize function
  const handleSummarize = async () => {
    if (!translatedText.trim()) return;
    setLoadingSummarize(true);
    setError("");
    try {
      const response = await axios.post("http://localhost:3000/summarizeForeign", {
        text: translatedText,
        sourceLang: "en",
      });

      const summarized =
        typeof response.data === "string"
          ? response.data
          : response.data.summary || "";

      setSummaryText(summarized);
    } catch (err) {
      setError("Summarization failed. Check backend connection.");
      console.error("Summarization error:", err.message);
    } finally {
      setLoadingSummarize(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">
      <div className="bg-gray-800 shadow-2xl rounded-2xl w-full max-w-2xl p-8 space-y-6 text-white">
        <h1 className="text-3xl font-semibold text-center text-indigo-400">
          🌍 Language Translator & Summarizer
        </h1>

        {error && (
          <div className="bg-red-800 text-red-400 p-3 rounded-lg text-center text-sm">
            {error}
          </div>
        )}

        {/* Language Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Select Input Language
          </label>
          <select
            value={inputLang}
            onChange={(e) => setInputLang(e.target.value)}
            className="w-full border border-gray-600 rounded-lg p-2 bg-gray-700 text-white focus:ring-2 focus:ring-indigo-400"
          >
            <option value="en">English</option>
            <option value="zh">Chinese</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="ru">Russian</option>
            <option value="hi">Hindi</option>
          </select>
        </div>

        {/* File Upload Section */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Upload a Text File (.txt)
          </label>
          <input
            type="file"
            accept=".txt"
            onChange={handleFileUpload}
            className="block w-full text-sm text-gray-300 border border-gray-600 rounded-lg cursor-pointer bg-gray-700 focus:ring-2 focus:ring-indigo-400"
          />
          <p className="text-xs text-gray-400 mt-1">
            The content will automatically appear in the text box below.
          </p>
        </div>

        {/* Input Text */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Enter or Upload Text
          </label>
          <textarea
            rows="5"
            placeholder="Enter text or upload a .txt file..."
            className="w-full border border-gray-600 rounded-lg p-3 bg-gray-700 text-white focus:ring-2 focus:ring-indigo-400 resize-none"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          ></textarea>
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={handleTranslate}
            disabled={loadingTranslate}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg shadow-md transition disabled:opacity-60"
          >
            {loadingTranslate ? "Translating..." : "Translate"}
          </button>
          <button
            onClick={handleSummarize}
            disabled={loadingSummarize || !translatedText.trim()}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow-md transition disabled:opacity-60"
          >
            {loadingSummarize ? "Summarizing..." : "Summarize"}
          </button>
        </div>

        {/* Output Sections */}
        <div>
          <h2 className="text-lg font-semibold text-gray-300 mt-4">
            🈯 Translated Output
          </h2>
          <div className="border border-gray-600 rounded-lg p-3 bg-gray-900 text-white h-40 overflow-y-auto">
            {translatedText || "Your translated text will appear here..."}
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-300 mt-4">
            📝 Summarized Output
          </h2>
          <div className="border border-gray-600 rounded-lg p-3 bg-gray-900 text-white h-40 overflow-y-auto">
            {summaryText || "Your summary will appear here..."}
          </div>
        </div>
      </div>
    </div>
  );
}
