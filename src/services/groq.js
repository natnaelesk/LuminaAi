import { SYSTEM_PROMPT } from './prompts.js';

export const sendMessageToAPI = async (message) => {
  const userContent = `
Student question: ${message}
Stick to Ambo University only.
`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-3b-instant",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userContent }
        ],
        temperature: 0.9,
        max_tokens: 300
      })
    });

    // Log HTTP status first
    console.log("Groq status:", response.status);

    const data = await response.json();

    // FULL RAW LOG — this is what we need
    console.log("Groq FULL RESPONSE:", data);

    // If Groq sent an error in JSON
    if (data.error) {
      return `Groq Error: ${data.error.message}`;
    }

    // If choices are missing
    if (!data.choices || !data.choices[0]) {
      return "Groq Error: Empty choices returned.";
    }

    return data.choices[0].message.content;

  } catch (err) {
    return `JS Error: ${err.message}`;
  }
};
