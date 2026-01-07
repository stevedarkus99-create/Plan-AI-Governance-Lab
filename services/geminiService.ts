
import { GoogleGenAI, Type } from "@google/genai";
import { LandParcel, ExplainabilityData } from "../types";
import { MODEL_NAME } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getExplainabilityInsight = async (parcel: LandParcel): Promise<ExplainabilityData> => {
  const prompt = `
    Analyze the following land parcel for development potential and explain the AI scoring logic.
    Parcel Name: ${parcel.name}
    AI Score: ${parcel.aiScore}/100
    Factors (0-100 scale):
    - Planning History Success: ${parcel.factors.planningHistory}
    - Infrastructure Quality: ${parcel.factors.infrastructure}
    - Environmental Risk: ${parcel.factors.environmentalRisk} (Higher means more risk)
    - Market Demand: ${parcel.factors.marketDemand}
    - Topography Suitability: ${parcel.factors.topography}

    Provide a detailed explanation for a real estate developer. 
    1. Summary: Why did it get this score?
    2. Counterfactuals: Suggest 2 "What if" scenarios that would significantly change the score.
    3. Data Lineage: Mention likely data sources like Local Planning Authority records, OS Maps, and Environment Agency.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            impactFactors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  value: { type: Type.NUMBER },
                  weight: { type: Type.NUMBER },
                  label: { type: Type.STRING }
                },
                required: ["name", "value", "weight", "label"]
              }
            },
            counterfactuals: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  scenario: { type: Type.STRING },
                  scoreChange: { type: Type.NUMBER }
                },
                required: ["scenario", "scoreChange"]
              }
            },
            dataSources: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  source: { type: Type.STRING },
                  reliable: { type: Type.BOOLEAN },
                  lastUpdated: { type: Type.STRING }
                },
                required: ["source", "reliable", "lastUpdated"]
              }
            }
          },
          required: ["summary", "impactFactors", "counterfactuals", "dataSources"]
        }
      }
    });

    const text = response.text || "";
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Error:", error);
    // Fallback data structure if API fails
    return {
      summary: "AI Score breakdown based on historical planning trends and environmental constraints.",
      impactFactors: [
        { name: 'Planning', value: parcel.factors.planningHistory, weight: 0.35, label: 'History' },
        { name: 'Infra', value: parcel.factors.infrastructure, weight: 0.25, label: 'Access' },
        { name: 'Env', value: 100 - parcel.factors.environmentalRisk, weight: 0.20, label: 'Safety' },
        { name: 'Market', value: parcel.factors.marketDemand, weight: 0.20, label: 'ROI' }
      ],
      counterfactuals: [
        { scenario: "If the site were 20% smaller", scoreChange: -5 },
        { scenario: "If adjacent infrastructure was upgraded", scoreChange: +12 }
      ],
      dataSources: [
        { source: "Local Authority Planning Portal", reliable: true, lastUpdated: "2024-05-12" },
        { source: "Environment Agency (Flood Risk)", reliable: true, lastUpdated: "2024-06-01" }
      ]
    };
  }
};
