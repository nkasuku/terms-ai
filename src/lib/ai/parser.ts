import type { ReviewResult } from '@/lib/types';

/**
 * Attempt to parse raw LLM output into a valid ReviewResult.
 *
 * Strategy:
 *  1. Try JSON.parse directly.
 *  2. Try extracting JSON from a markdown code block.
 *  3. Fall back to a minimal ReviewResult with the raw text as the summary.
 */
export function parseReviewOutput(rawOutput: string): ReviewResult {
  const trimmed = rawOutput.trim();

  // 1. Direct JSON parse
  const direct = tryParse(trimmed);
  if (direct) return normalise(direct);

  // 2. Extract from markdown code fences (```json ... ``` or ``` ... ```)
  const fenceMatch = trimmed.match(/```(?:json)?\s*\n?([\s\S]*?)```/);
  if (fenceMatch) {
    const extracted = tryParse(fenceMatch[1].trim());
    if (extracted) return normalise(extracted);
  }

  // 3. Last resort — try to find any top-level JSON object in the string
  const braceStart = trimmed.indexOf('{');
  const braceEnd = trimmed.lastIndexOf('}');
  if (braceStart !== -1 && braceEnd > braceStart) {
    const substring = trimmed.slice(braceStart, braceEnd + 1);
    const extracted = tryParse(substring);
    if (extracted) return normalise(extracted);
  }

  // 4. Fallback
  return fallback(trimmed);
}

function tryParse(text: string): Record<string, unknown> | null {
  try {
    const parsed = JSON.parse(text);
    if (typeof parsed === 'object' && parsed !== null && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Ensure every required field exists and has the correct shape so downstream
 * code can rely on the ReviewResult contract.
 */
function normalise(raw: Record<string, unknown>): ReviewResult {
  return {
    executiveSummary: asString(raw.executiveSummary, ''),
    overallRiskLevel: asRiskLevel(raw.overallRiskLevel),
    clauses: Array.isArray(raw.clauses)
      ? raw.clauses.map(normaliseClause)
      : [],
    draftingQualityScore: asNumber(raw.draftingQualityScore, 5),
    draftingQualityNotes: asString(raw.draftingQualityNotes, ''),
    recommendations: Array.isArray(raw.recommendations)
      ? raw.recommendations.map((r: unknown) => String(r))
      : [],
  };
}

function normaliseClause(raw: unknown): {
  clauseTitle: string;
  originalText: string;
  riskLevel: 'high' | 'medium' | 'low';
  issue: string;
  proposedRevision: string;
  reasoning: string;
} {
  const obj = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<
    string,
    unknown
  >;
  return {
    clauseTitle: asString(obj.clauseTitle, 'Untitled Clause'),
    originalText: asString(obj.originalText, ''),
    riskLevel: asRiskLevel(obj.riskLevel),
    issue: asString(obj.issue, ''),
    proposedRevision: asString(obj.proposedRevision, ''),
    reasoning: asString(obj.reasoning, ''),
  };
}

function asString(value: unknown, fallback: string): string {
  return typeof value === 'string' ? value : fallback;
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : fallback;
}

function asRiskLevel(value: unknown): 'high' | 'medium' | 'low' {
  if (value === 'high' || value === 'medium' || value === 'low') return value;
  return 'medium';
}

function fallback(rawText: string): ReviewResult {
  return {
    executiveSummary: rawText,
    overallRiskLevel: 'medium',
    clauses: [],
    draftingQualityScore: 5,
    draftingQualityNotes:
      'Unable to parse structured output from LLM. Raw response included as the executive summary.',
    recommendations: [
      'Re-run the review — the model did not return valid JSON.',
    ],
  };
}
