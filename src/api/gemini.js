import { GoogleGenAI } from "@google/genai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const ai = new GoogleGenAI({ apiKey: API_KEY });

export const sendMessageToGemini = async (message) => {
  try {
    const prompt = `
You are an expert frontend developer and UI/UX designer.
Respond as a friendly AI chatbot.
User says: "${message}"
Keep your answers concise and clear.
`;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error(error);
    return "Error: Could not get response from AI.";
  }
};
