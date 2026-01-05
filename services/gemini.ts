
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function estimateDistance(pickup: string, destination: string): Promise<{ distance: number, tolls: number }> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a local transport expert for Neemuch, Madhya Pradesh. 
      Calculate the precise road distance (one-way) between "${pickup}" and "${destination}". 
      Identify all NHAI toll plazas between these locations for a light commercial vehicle like a Maruti Eeco. 
      Provide the total toll amount in Indian Rupees (INR).
      If the destination is within Neemuch city, distance should be small (5-10km) and tolls should be 0.
      Return the answer as JSON only.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            distance: { type: Type.NUMBER, description: "Exact one-way distance in KM" },
            tolls: { type: Type.NUMBER, description: "Total highway toll charges for one-way journey" }
          },
          required: ["distance", "tolls"]
        }
      }
    });

    const data = JSON.parse(response.text || "{}");
    return {
      distance: data.distance || 0,
      tolls: data.tolls || 0
    };
  } catch (error) {
    console.error("Gemini Distance Estimation Error:", error);
    return { distance: 100, tolls: 0 };
  }
}
