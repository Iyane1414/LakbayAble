
import { GoogleGenAI, Type } from "@google/genai";
import { AIAnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // Here, we'll rely on the environment providing the key.
  console.warn("API_KEY not found in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    ramp: {
      type: Type.OBJECT,
      description: "Presence of a ramp for wheelchair access.",
      properties: {
        present: { type: Type.BOOLEAN, description: "True if a ramp is visible, false otherwise." },
        confidence: { type: Type.NUMBER, description: "Confidence score from 0.0 to 1.0." },
      },
      required: ['present', 'confidence']
    },
    stairs: {
      type: Type.OBJECT,
      description: "Presence of stairs at the entrance.",
      properties: {
        present: { type: Type.BOOLEAN, description: "True if stairs are visible, false otherwise." },
        confidence: { type: Type.NUMBER, description: "Confidence score from 0.0 to 1.0." },
      },
       required: ['present', 'confidence']
    },
    doorWidthCm: {
      type: Type.OBJECT,
      description: "Estimated width of the main entrance door in centimeters.",
      properties: {
        value: { type: Type.INTEGER, description: "Estimated door width in cm. Use -1 if not estimable." },
        confidence: { type: Type.NUMBER, description: "Confidence score from 0.0 to 1.0." },
      },
       required: ['value', 'confidence']
    },
  },
  required: ['ramp', 'stairs', 'doorWidthCm']
};

export const analyzeAccessibilityFeatures = async (base64Image: string): Promise<AIAnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image,
            },
          },
          {
            text: 'Analyze the provided image of a building entrance for accessibility features. Identify if a ramp or stairs are present, and estimate the main door width in centimeters. Provide your analysis in a JSON format. If a feature cannot be determined, reflect that with low confidence. If door width cannot be estimated, use -1 for the value.',
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    
    // Validate and handle potential null values from the model
    if (result.doorWidthCm && result.doorWidthCm.value === -1) {
        result.doorWidthCm.value = null;
    }

    return result as AIAnalysisResult;

  } catch (error) {
    console.error("Error analyzing image with Gemini API:", error);
    throw new Error("Failed to analyze image. Please ensure your API key is configured correctly.");
  }
};
