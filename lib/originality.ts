import { generateText } from "@/lib/gemini";
import type { OriginalityResult } from "@/utils/originality";

/**
 * Server-only LLM-based originality review.
 *
 * Note: this is a heuristic review by the model (clichés, generic phrasing,
 * lack of a unique voice). It does not compare against a plagiarism database.
 *
 * Returns null when the review cannot be produced, so the UI shows nothing
 * rather than a made-up score.
 */

const SAMPLE_CHARS = 2000;
const RISK_LEVELS = ["low", "medium", "high"] as const;

export async function analyzeOriginality(
  content: string
): Promise<OriginalityResult | null> {
  if (!content || content.trim().length === 0) return null;

  const prompt = `Review the following text for originality. Consider:
1. Common phrases or clichés
2. Generic, template-like wording
3. Whether it has a distinct voice and perspective
4. Passages that look copied from well-known sources

Respond with JSON only, in exactly this shape:
{"score": <integer 0-10, 10 = fully original>, "riskLevel": "low" | "medium" | "high", "analysis": "<2-3 sentences>", "suggestions": ["<short suggestion>", ...]}

Text:
"""
${content.substring(0, SAMPLE_CHARS)}
"""`;

  try {
    const raw = await generateText(prompt, {
      temperature: 0.2,
      maxOutputTokens: 1024,
      responseMimeType: "application/json",
    });
    const parsed = JSON.parse(raw);

    // Accept decimal strings from the model, but don't coerce null or arrays to scores.
    const rawScore = parsed?.score;
    const numericScore =
      typeof rawScore === "string" && /^-?\d+(?:\.\d+)?$/.test(rawScore.trim())
        ? Number(rawScore)
        : rawScore;
    if (!Number.isFinite(numericScore)) return null;

    const score = Math.round(Math.min(10, Math.max(0, numericScore)));

    const riskLevel = RISK_LEVELS.includes(parsed.riskLevel)
      ? (parsed.riskLevel as OriginalityResult["riskLevel"])
      : score >= 8
      ? "low"
      : score >= 5
      ? "medium"
      : "high";

    return {
      score,
      isOriginal: riskLevel === "low",
      riskLevel,
      analysis: typeof parsed.analysis === "string" ? parsed.analysis : "",
      suggestions: Array.isArray(parsed.suggestions)
        ? parsed.suggestions.filter((s: unknown) => typeof s === "string").slice(0, 5)
        : [],
    };
  } catch (error) {
    console.error("Originality review failed:", error);
    return null;
  }
}
