import { GoogleGenerativeAI } from '@google/generative-ai';
import { NutritionResult } from '@/types';

const MODEL = 'gemini-2.5-flash-lite';

const SYSTEM_PROMPT = `You are a nutrition expert. Analyze the food provided and return a JSON array of nutritional data.

Return ONLY a valid JSON array — no markdown, no code fences, no explanation.
Each element represents one food item or component.

Schema for each element:
{
  "name": "string",
  "calories": number,
  "protein": number,
  "carbs": number,
  "fat": number,
  "servingSize": "string"
}

Guidelines:
- Break composite meals into individual components (e.g. "chicken burger and fries" → patty, bun, fries)
- Use realistic portion sizes for a typical single serving
- All numeric values must be numbers (not strings)
- protein, carbs, fat are in grams per servingSize
- If you cannot identify something, estimate conservatively`;

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY is not set');
  return new GoogleGenerativeAI(apiKey);
}

export async function analyzeTextQuery(query: string): Promise<NutritionResult[]> {
  const genAI = getClient();
  const model = genAI.getGenerativeModel({
    model: MODEL,
    generationConfig: { responseMimeType: 'application/json' },
  });

  const prompt = `${SYSTEM_PROMPT}\n\nFood description: ${query}`;
  const result = await model.generateContent(prompt);
  const text = result.response.text();
  return JSON.parse(text) as NutritionResult[];
}

export async function analyzeImage(
  base64Data: string,
  mimeType: string
): Promise<NutritionResult[]> {
  const genAI = getClient();
  const model = genAI.getGenerativeModel({
    model: MODEL,
    generationConfig: { responseMimeType: 'application/json' },
  });

  const result = await model.generateContent([
    { inlineData: { data: base64Data, mimeType } },
    `${SYSTEM_PROMPT}\n\nAnalyze the food(s) visible in this image and return their nutritional estimates.`,
  ]);
  const text = result.response.text();
  return JSON.parse(text) as NutritionResult[];
}
