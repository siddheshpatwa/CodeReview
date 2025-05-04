const { GoogleGenAI }= require("@google/genai");
const dotenv = require('dotenv');

dotenv.config();

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
async function generateContent(prompt) {
  const result = await ai.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: prompt,
  });

  if (!result || !result.candidates || result.candidates.length === 0) {
    throw new Error("No candidates found in the response");
  }

  return result.candidates[0].content || 'No content found'; 
}

module.exports=generateContent;
