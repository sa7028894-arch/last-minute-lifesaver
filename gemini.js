const GEMINI_API_KEY = "YOUR_API_KEY_HERE";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

async function askGemini(prompt) {
  try {
    document.getElementById("aiResponse").innerText = "⏳ Thinking...";

    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }]
      })
    });

    const data = await response.json();

    if (data.candidates && data.candidates[0]) {
      return data.candidates[0].content.parts[0].text;
    } else {
      return "⚠️ No response from AI. Check your API key.";
    }

  } catch (error) {
    return "❌ Error connecting to AI: " + error.message;
  }
} 
