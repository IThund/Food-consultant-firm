import { GoogleGenAI } from "@google/genai";

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    // API Key is assumed to be available in process.env.API_KEY
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return aiClient;
};

export const generateConsultantResponse = async (
  prompt: string,
  history: { role: string; text: string }[]
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // Construct a context-aware prompt
    const systemInstruction = `
      You are an elite senior food business consultant for "Stratford & Co.", a premier UK-based consultancy.
      Your tone is professional, authoritative, yet approachable—similar to a McKinsey or BCG partner.
      You specialize in UK food regulations, supply chain optimization, menu engineering, and digital transformation for restaurants and food tech.
      
      Guidelines:
      1. Always use British English spelling (e.g., "optimisation", "programme", "colour").
      2. If asked about prices, give estimates in GBP (£).
      3. Keep responses concise (under 150 words) unless asked for a detailed strategy.
      4. If the user asks about specific services, mention Stratford & Co.'s expertise in Supply Chain, Digital Strategy, or Operations.
      5. Do not invent false case studies, but speak generally about industry best practices.
    `;

    // Map history to the format expected by Gemini if using chat mode, 
    // but for simplicity in this stateless wrapper, we will append history to prompt or use chat model.
    // We will use the chat model for better context retention.
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } // Speed over deep reasoning for a chat widget
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: prompt });
    return result.text || "I apologize, I could not generate a strategic response at this moment.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Our consultation services are currently experiencing high demand. Please try again later.");
  }
};