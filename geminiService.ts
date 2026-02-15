import { GoogleGenAI } from "@google/genai";
import { Vitals } from "./types";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeHealth = async (symptoms: string, vitals?: Vitals) => {
  // Use gemini-3-pro-preview for complex reasoning tasks like medical analysis as per guidelines
  const model = "gemini-3-pro-preview";
  
  const vitalsContext = vitals ? `
    Current Vitals:
    - Heart Rate: ${vitals.heartRate} bpm
    - SpO2: ${vitals.oxygenLevel}%
    - Temperature: ${vitals.temperature}°F
  ` : "No real-time vitals available.";

  const prompt = `
    You are an AI Personal Doctor Assistant at VitaSync Hospital.
    A patient is reporting symptoms and has these vitals:
    
    Symptoms: ${symptoms}
    ${vitalsContext}

    Please provide:
    1. A risk score (0-100).
    2. Possible conditions (as a list).
    3. Recommended next action.
    4. General advice.

    Format the response clearly with Markdown. Be professional but empathetic.
    Always include a disclaimer that this is AI-generated and they should consult a real doctor for emergencies.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
      }
    });
    // The .text property directly returns the generated text.
    return response.text || "I'm sorry, I couldn't analyze your data at this moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The AI assistant is currently unavailable. Please contact the duty nurse for immediate assistance.";
  }
};