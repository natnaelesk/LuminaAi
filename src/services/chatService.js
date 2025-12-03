import { SYSTEM_PROMPT } from './prompts.js';
import knowledge from '../data/knowledge.json';

// 🔍 Simple similarity check
function findInKnowledgeBase(userMessage) {
  const msg = userMessage.toLowerCase();

  for (const item of knowledge) {
    // Match by topic
    if (msg.includes(item.topic.toLowerCase())) return item.answer;

    // Match by keywords
    if (msg.includes(item.question.toLowerCase().split(" ")[0])) return item.answer;
  }

  return null;
}

export const sendMessageToAPI = async (message) => {
  // Step 1: Try local JSON lookup
  const localAnswer = findInKnowledgeBase(message);

  if (localAnswer) {
    return localAnswer; // Return immediately, no Groq call
  }

  // Step 2: If nothing in JSON → Use Groq AI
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
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userContent }
        ],
        temperature: 0.7,
        max_tokens: 300
      })
    });

    const data = await response.json();
    return data.choices?.[0]?.message?.content || "No response.";
  } catch (err) {
    return `Error: ${err.message}`;
  }
};
