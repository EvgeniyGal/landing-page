import OpenAI from "openai";
import { buildGenerationPrompt } from "@/lib/flashcard/prompt";
import {
  generatedCardSchema,
  JSON_SYSTEM_PROMPT,
  CARD_JSON_SCHEMA,
  type GeneratedCard,
} from "@/lib/flashcard/schema";
import {
  getOpenRouterApiKey,
  OPENROUTER_BASE_URL,
  OPENROUTER_FREE_MODEL,
} from "@/lib/openrouter/config";

function createClient(apiKey: string) {
  return new OpenAI({
    apiKey,
    baseURL: OPENROUTER_BASE_URL,
  });
}

function extractJson(text: string) {
  const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = fenced?.[1]?.trim() || text.trim();
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start === -1 || end === -1) {
    throw new Error("OpenRouter returned empty content");
  }
  return JSON.parse(raw.slice(start, end + 1)) as unknown;
}

export async function generateFlashcardContent(input: {
  prompt: string;
  word: string;
  apiKey?: string;
  model?: string;
}): Promise<GeneratedCard> {
  const apiKey = input.apiKey ?? getOpenRouterApiKey();
  if (!apiKey) {
    throw new Error("Missing OPENROUTER_API_KEY");
  }

  const model = input.model ?? OPENROUTER_FREE_MODEL;
  const client = createClient(apiKey);
  const userContent = buildGenerationPrompt(input.prompt, input.word);

  try {
    const completion = await client.chat.completions.create({
      model,
      messages: [
        { role: "system", content: JSON_SYSTEM_PROMPT },
        { role: "user", content: userContent },
      ],
      temperature: 0.4,
      response_format: {
        type: "json_schema",
        json_schema: CARD_JSON_SCHEMA,
      },
    });
    const text = completion.choices[0]?.message?.content?.trim();
    if (!text) {
      throw new Error("OpenRouter returned empty content");
    }
    return generatedCardSchema.parse(JSON.parse(text));
  } catch (error) {
    const completion = await client.chat.completions.create({
      model,
      messages: [
        { role: "system", content: `${JSON_SYSTEM_PROMPT}\nRespond with a JSON object only.` },
        { role: "user", content: userContent },
      ],
      temperature: 0.4,
    });
    const text = completion.choices[0]?.message?.content?.trim();
    if (!text) {
      throw error instanceof Error ? error : new Error("OpenRouter returned empty content");
    }
    return generatedCardSchema.parse(extractJson(text));
  }
}
