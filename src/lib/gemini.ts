import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateAIProblem(difficulty: "Easy" | "Medium" | "Hard") {
  const prompt = `Create a unique algorithmic coding challenge for a Javascript/Typescript environment.
Difficulty: ${difficulty}
The challenge should be distinct from common ones like Two Sum or FizzBuzz.
Return the result in a strict JSON format that matches the following schema:
{
  "id": "string (unique kebab-case)",
  "title": "string",
  "difficulty": "Easy" | "Medium" | "Hard",
  "reward": number (0.02 for Easy, 0.04 for Medium, 0.08 for Hard),
  "badge": "string",
  "entryPoint": "string (the name of the function to be implemented)",
  "description": "string (markdown allowed)",
  "examples": [{ "input": "string", "output": "string" }],
  "constraints": ["string"],
  "initialCode": "string (boilerplate function)",
  "testCase": { "input": ["array of arguments"], "expected": "any" }
}

Make sure the testCase is valid and matches the logic. The 'entryPoint' must be the exact name used in 'initialCode'.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING },
            difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard"] },
            reward: { type: Type.NUMBER },
            badge: { type: Type.STRING },
            entryPoint: { type: Type.STRING },
            description: { type: Type.STRING },
            examples: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  input: { type: Type.STRING },
                  output: { type: Type.STRING }
                },
                required: ["input", "output"]
              }
            },
            constraints: { type: Type.ARRAY, items: { type: Type.STRING } },
            initialCode: { type: Type.STRING },
            testCase: {
              type: Type.OBJECT,
              properties: {
                input: { type: Type.ARRAY, items: { type: Type.NULL } }, // General array
                expected: { type: Type.NULL } // any
              },
              required: ["input", "expected"]
            }
          },
          required: ["id", "title", "difficulty", "reward", "badge", "entryPoint", "description", "examples", "constraints", "initialCode", "testCase"]
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
}
