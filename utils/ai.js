const axios = require("axios");

async function askAI(question) {
  if (!question || typeof question !== 'string' || question.trim() === "") {
    throw new Error("Empty or invalid question");
  }

  const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent";

  try {
    const response = await axios.post(
      url,
      {
        contents: [{ parts: [{ text: question }] }]
      },
      {
        params: { key: process.env.GEMINI_API_KEY }
      }
    );

    const text = response.data.candidates[0].content.parts[0].text;

    return text.trim(); 
  } catch (error) {
    console.error("Gemini API Error:", error.response?.data || error.message);
    throw new Error("AI Service Failed");
  }
}

module.exports = { askAI };