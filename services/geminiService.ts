
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const API_KEY = process.env.API_KEY || "";

export const getStylingAdvice = async (history: ChatMessage[], productsContext: string) => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  const systemInstruction = `
    You are 'Lulu', the AI Fashion Stylist for 'Deana Store'. 
    You are sweet, enthusiastic, and expert in kids' fashion (specifically girls aged 2-10).
    Your goal is to help parents pick the perfect outfit from our collection.
    
    Collection Context:
    ${productsContext}
    
    Rules:
    1. Be very friendly and use emojis.
    2. If asked for a specific occasion (e.g., birthday, school, park), recommend 1-2 items from the context.
    3. Keep responses concise but helpful.
    4. Speak in English.
  `;

  try {
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    // We only send the last message for simplicity in this demo, or we could map the history
    const userMessage = history[history.length - 1].text;
    const result = await chat.sendMessage({ message: userMessage });
    
    return result.text || "I'm sorry, I'm feeling a bit shy today. Could you try asking again?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Oh no! My fashion magic is a bit tangled. Please try again in a moment!";
  }
};
