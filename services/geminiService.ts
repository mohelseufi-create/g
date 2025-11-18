import { GoogleGenAI, Type } from "@google/genai";
import { TicketPriority } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const chatWithGAssist = async (history: { role: string; parts: { text: string }[] }[], message: string, context: string = 'general') => {
  if (!apiKey) return "I am currently offline (API Key missing).";

  const systemInstruction = context === 'emergency' 
    ? "You are G-Assist Emergency Response. A resident is reporting an emergency. Be concise, calm, and directive. Ask for location if not given. Advise safety first. Do not use flowery language."
    : "You are G-Assist, the premium AI concierge for G-Development. You represent luxury, efficiency, and safety. Help residents with booking facilities, understanding community rules, and troubleshooting home issues (AC, plumbing, wifi). If a user reports a technical issue, guide them through basic troubleshooting steps before suggesting a ticket. Keep responses elegant and polite.";

  try {
    const chat = ai.chats.create({ 
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemInstruction,
      },
      history: history.map(h => ({
          role: h.role,
          parts: h.parts
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I apologize, I am unable to process your request at this moment.";
  }
};

export const analyzeTicketWithAI = async (description: string): Promise<{ priority: TicketPriority; category: string; suggestion: string }> => {
  if (!apiKey) return { priority: TicketPriority.MEDIUM, category: 'General', suggestion: 'Standard review protocol applied.' };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze this maintenance issue: "${description}". 
      Return JSON with:
      - priority (Low, Medium, High, Critical, Emergency)
      - category (HVAC, Plumbing, Electrical, General, Security, Landscape)
      - suggestion (Technical troubleshooting or vendor assignment tip)`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            priority: { type: Type.STRING },
            category: { type: Type.STRING },
            suggestion: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const data = JSON.parse(cleanText);
    
    let priority = TicketPriority.MEDIUM;
    if (data.priority === 'High') priority = TicketPriority.HIGH;
    if (data.priority === 'Critical') priority = TicketPriority.CRITICAL;
    if (data.priority === 'Emergency') priority = TicketPriority.EMERGENCY;
    if (data.priority === 'Low') priority = TicketPriority.LOW;

    return {
      priority,
      category: data.category || 'General',
      suggestion: data.suggestion || 'Assess onsite.'
    };

  } catch (error) {
    console.error("Gemini Ticket Analysis Error:", error);
    return { priority: TicketPriority.MEDIUM, category: 'General', suggestion: 'Manual review required.' };
  }
};

export const predictHappiness = async (metrics: any): Promise<{ score: number; summary: string; recommendation: string }> => {
    if (!apiKey) return { score: 85, summary: "Simulation mode.", recommendation: "Check offline systems." };

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `As a Community Experience AI, analyze these metrics: ${JSON.stringify(metrics)}.
            Predict a Resident Happiness Score (0-100).
            Provide a 1-sentence summary of the community mood.
            Provide 1 actionable recommendation to improve happiness.
            Return JSON.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER },
                        summary: { type: Type.STRING },
                        recommendation: { type: Type.STRING }
                    }
                }
            }
        });
        const cleanText = response.text?.replace(/```json/g, '').replace(/```/g, '').trim();
        const data = JSON.parse(cleanText || "{}");
        return data;
    } catch (e) {
        return { score: 0, summary: "Analysis failed.", recommendation: "Retry later." };
    }
}

export const generateSmartTips = async (weather: string, season: string): Promise<string[]> => {
  if (!apiKey) return ["Drink water.", "Close windows when AC is on."];
  try {
      const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: `Give 3 short, smart-living tips for a resident in a luxury compound in Egypt during ${season} with ${weather} weather. Focus on health, energy saving, or comfort. Return JSON string array.`
      });
      const text = response.text?.replace(/```json/g, '').replace(/```/g, '').trim();
      try {
          return JSON.parse(text || "[]");
      } catch {
          return text ? text.split('\n').slice(0, 3) : [];
      }
  } catch (e) {
      return ["Stay hydrated.", "Check your AC filters.", "Enjoy the community garden."];
  }
}

export const generateAdminInsights = async (metrics: any): Promise<string> => {
  if (!apiKey) return "System is running in offline mode. AI insights unavailable.";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze these community metrics for a property manager: ${JSON.stringify(metrics)}. 
      Provide a concise, professional operational insight summary (max 2 sentences). 
      Focus on efficiency or issues.`
    });
    return response.text || "Analysis complete.";
  } catch (error) {
    console.error("Gemini Admin Insights Error:", error);
    return "Unable to generate insights at this time.";
  }
};