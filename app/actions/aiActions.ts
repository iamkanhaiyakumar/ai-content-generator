"use server";

import Templates from "@/app/(data)/Template";
import { CREDIT_LIMIT } from "@/lib/constants";
import { generateText } from "@/lib/gemini";
import { analyzeOriginality } from "@/lib/originality";
import { getCurrentUserEmail, getUsageForEmail, saveOutput } from "@/lib/usage";
import type { OriginalityResult } from "@/utils/originality";

const MAX_FIELD_CHARS = 10_000;
const MAX_TONE_CHARS = 40;

export type GenerateContentResult =
  | {
      ok: true;
      output: string;
      originality: OriginalityResult | null;
      totalUsage: number;
    }
  | {
      ok: false;
      error:
        | "unauthenticated"
        | "unknown_template"
        | "invalid_input"
        | "limit_reached"
        | "generation_failed";
      totalUsage?: number;
    };

/**
 * Generates content for a template on the server.
 *
 * - The user is identified from the Clerk session.
 * - The prompt comes from the server-side template list, not from the browser.
 * - The credit limit is checked here, so it cannot be bypassed from the client.
 * - Each request is an independent Gemini call (no shared chat history).
 */
export async function generateContent(
  templateSlug: string,
  formData: Record<string, unknown>
): Promise<GenerateContentResult> {
  const email = await getCurrentUserEmail();
  if (!email) return { ok: false, error: "unauthenticated" };

  const template = Templates.find((t) => t.slug === templateSlug);
  if (!template) return { ok: false, error: "unknown_template" };

  // Keep only the fields this template defines, as trimmed strings.
  const allowedFields = new Set((template.form ?? []).map((f) => f.name));
  const inputs: Record<string, string> = {};
  for (const [key, value] of Object.entries(formData ?? {})) {
    if (allowedFields.has(key) && typeof value === "string" && value.trim()) {
      inputs[key] = value.slice(0, MAX_FIELD_CHARS);
    }
  }
  if (Object.keys(inputs).length === 0) {
    return { ok: false, error: "invalid_input" };
  }

  const tone =
    typeof formData?.tone === "string" && formData.tone.length <= MAX_TONE_CHARS
      ? formData.tone
      : "";

  const usedSoFar = await getUsageForEmail(email);
  if (usedSoFar >= CREDIT_LIMIT) {
    return { ok: false, error: "limit_reached", totalUsage: usedSoFar };
  }

  const prompt =
    JSON.stringify(inputs) +
    ", " +
    template.aiPrompt +
    (tone ? ` Use a ${tone} tone.` : "");

  let output: string;
  try {
    output = await generateText(prompt);
  } catch (error) {
    console.error("Gemini generation failed:", error);
    return { ok: false, error: "generation_failed", totalUsage: usedSoFar };
  }

  const [originality] = await Promise.all([
    analyzeOriginality(output),
    saveOutput({
      email,
      templateSlug: template.slug,
      formData: tone ? { ...inputs, tone } : inputs,
      aiResponse: output,
    }).catch((error) => console.error("Error saving to DB:", error)),
  ]);

  return {
    ok: true,
    output,
    originality,
    totalUsage: usedSoFar + output.length,
  };
}
