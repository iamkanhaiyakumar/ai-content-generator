import { GoogleGenerativeAI, type GenerationConfig } from "@google/generative-ai";

/**
 * Server-only Gemini client.
 *
 * The API key is read from GEMINI_API_KEY (no NEXT_PUBLIC_ prefix), so Next.js
 * never ships it to the browser. Only import this file from server code
 * (server actions, route handlers, server components).
 */

const DEFAULT_MODEL = "gemini-2.5-flash";

let client: GoogleGenerativeAI | null = null;

function getClient(): GoogleGenerativeAI {
  if (typeof window !== "undefined") {
    throw new Error("lib/gemini must only be used on the server");
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  if (!client) {
    client = new GoogleGenerativeAI(apiKey);
  }
  return client;
}

/**
 * Sends one independent prompt to Gemini and returns the text response.
 * Each call is stateless: no chat history is shared between requests or users.
 */
export async function generateText(
  prompt: string,
  config: GenerationConfig = {}
): Promise<string> {
  const model = getClient().getGenerativeModel({
    model: process.env.GEMINI_MODEL || DEFAULT_MODEL,
    generationConfig: {
      temperature: 1,
      topP: 0.95,
      maxOutputTokens: 8192,
      ...config,
    },
  });

  const result = await model.generateContent(prompt);
  return result.response.text();
}
