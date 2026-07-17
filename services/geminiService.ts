
import { GoogleGenAI, Type } from "@google/genai";
import { MENU_DATA } from "../data/menu";

export const getFoodRecommendation = async (preference: string) => {
  try {
    // Initializing the Gemini API client using the correct pattern as specified in instructions
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const menuContext = MENU_DATA.map(item => `${item.name} (${item.category}): ${item.description} - ${item.price} TK`).join('\n');

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User preference: "${preference}". Based on the Chillox menu below, recommend 2 items and explain why. \n\nMenu:\n${menuContext}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  itemName: { type: Type.STRING },
                  reason: { type: Type.STRING }
                },
                required: ["itemName", "reason"]
              }
            }
          },
          required: ["recommendations"]
        }
      }
    });

    // Accessing the .text property directly from the GenerateContentResponse object
    const jsonStr = response.text?.trim() || "{\"recommendations\": []}";
    return JSON.parse(jsonStr).recommendations;
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return [];
  }
};
