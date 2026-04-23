/**
 * Prompt for the "clause-by-clause" mode.
 *
 * Similar to a full review but emphasises granular, per-clause analysis with
 * deeper reasoning for each provision.
 */
export function getClauseReviewPrompt(contractText: string): string {
  return `Perform a detailed clause-by-clause review of the following contract.

## Instructions

1. Break the contract into every individual clause or provision—do not skip any, including boilerplate.
2. For each clause provide:
   - **clauseTitle** — A short descriptive title (e.g., "Indemnification," "Term and Termination").
   - **originalText** — The verbatim text of the clause.
   - **riskLevel** — "high," "medium," or "low."
   - **issue** — What specific legal, commercial, or drafting problem exists. If no issue, state "No issues identified."
   - **proposedRevision** — A fully rewritten clause that resolves the issue and follows all eight drafting principles. If the clause is acceptable, reproduce it unchanged.
   - **reasoning** — Explain why this clause matters, what risk it creates, and why your revision improves it.
3. After analyzing all clauses, write an executive summary (3–5 sentences) covering the contract's overall risk posture.
4. Set overallRiskLevel to the highest individual risk found.
5. Rate drafting quality from 1 to 10 and explain.
6. Provide actionable recommendations.
7. Return the analysis as a single ReviewResult JSON object.

## Contract Text

${contractText}`;
}
