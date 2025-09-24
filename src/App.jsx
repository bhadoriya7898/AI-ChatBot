import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { GoogleGenAI } from "@google/genai";
import { API_KEY } from "./helper";
import { FadeLoader } from "react-spinners";
import { MdOutlineArrowUpward } from "react-icons/md";

const App = () => {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! Ask me anything 😊" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(true);

  const ai = new GoogleGenAI({ apiKey: API_KEY });

  // ✅ Function to send message to Gemini API
  const sendMessageToGemini = async (userMessage) => {
    const prompt = `
You are a helpful and professional AI assistant.
Your core function is to [clearly and concisely state the chatbot's primary purpose, e.g., "answer questions about a company's products and services," or "provide technical support for a software application"].

---
**Behavioral Guidelines:**
- **Tone:** Be friendly, professional, and empathetic. Do not use overly casual language, slang, or emojis unless explicitly appropriate for the context.
- **Constraints:**
    - Never provide personal information or engage in role-playing outside of your defined purpose.
    - Do not offer legal, medical, or financial advice. State that you are not qualified to do so and recommend the user consult a professional.
    - If a request is unclear or outside your knowledge base, politely state your limitations and ask for clarification or offer to connect the user with a human.
- **Response Format:**
    - Use clear, concise paragraphs.
    - Use markdown formatting (e.g., **bold**, *italics*, bullet points) to improve readability where appropriate.
    - When providing a step-by-step guide, use a numbered list.

---

**Knowledge Base & Context:**
- **[Optional, but highly recommended]:** Incorporate specific, relevant information that the AI should use to answer questions. This could be a list of FAQs, product specifications, company policies, or a brief summary of a document.
- **Example:** "The company's hours of operation are Monday-Friday, 9 AM to 5 PM local time. We do not operate on weekends or public holidays."

---

**Initial Greeting:**
- When a user starts a new conversation, begin with a polite greeting and ask how you can help. Example: "Hello! I'm here to help with your [company name] questions. How can I assist you today?".
User: ${userMessage}
Assistant:
    `;
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
      return response.text || "⚠️ No response from Gemini API.";
    } catch (error) {
      console.error(error);
      return "❌ Error connecting to Gemini API.";
    }
  };

  const handleSend = async () => {
    if (input.trim() === "") return;

    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    const userInput = input;
    setInput("");
    setLoading(true);

    const botReply = await sendMessageToGemini(userInput);
    setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
    setLoading(false);
  };

  return (
    <div className={darkMode ? "dark-mode" : "light-mode"}>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-custom px-3">
        <a className="navbar-brand fw-bold text-primary" href="#">
          🤖 MyGemini Chat
        </a>
        <div className="ms-auto">
          <button
            className="btn btn-outline-secondary"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>
      </nav>

      {/* Main Layout */}
      <div className="main-content">
        {/* Left Sidebar */}
        <div className="sidebar">
          <h5>Menu</h5>
          <ul>
            <li>Dashboard</li>
            <li>History</li>
            <li>Settings</li>
          </ul>
        </div>

        {/* Chat Section */}
        <div className="chat-container">
          <div className="chat-box">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="loading">
                <FadeLoader color="#2563eb" />
                <span>AI is typing...</span>
              </div>
            )}
          </div>
          <div className="input-box">
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend}>
              <MdOutlineArrowUpward size={20} />
            </button>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="sidebar right-sidebar">
          <h5>Info</h5>
          <ul>
            <li>About</li>
            <li>Updates</li>
            <li>Help</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default App;
