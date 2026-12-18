/**
 * Client-safe types and helpers for the originality review.
 * The analysis itself runs on the server (see lib/originality.ts).
 */

export interface OriginalityResult {
  score: number; // 0-10, where 10 is fully original
  isOriginal: boolean;
  riskLevel: "low" | "medium" | "high";
  analysis: string;
  suggestions: string[];
}

export function getOriginalityRiskLabel(result: OriginalityResult): string {
  if (result.riskLevel === "low") return "Safe to use";
  if (result.riskLevel === "medium") return "Review before publishing";
  return "Low originality - consider revising";
}
