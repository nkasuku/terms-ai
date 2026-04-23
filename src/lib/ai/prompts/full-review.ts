/**
 * Prompt for the "full-review" mode.
 *
 * Instructs the LLM to perform a comprehensive review of the entire contract
 * and return structured JSON.
 */
export function getFullReviewPrompt(contractText: string): string {
  return `Perform a comprehensive review of the following contract.

## Instructions

1. Read the entire contract carefully.
2. Identify every distinct provision and clause.
3. For each clause, assess the risk level:
   - **high** — Creates significant legal exposure, one-sided obligation, or ambiguous liability.
   - **medium** — Departs from best practice or contains language that could be improved.
   - **low** — Acceptable as written or only minor stylistic issues.
4. For every clause flagged as high or medium risk, propose a concrete revision that follows all eight drafting principles.
5. Provide an executive summary (3–5 sentences) covering the contract's overall posture, key risks, and recommended next steps.
6. Rate the overall drafting quality from 1 (poor) to 10 (excellent) and explain your score.
7. Include a list of actionable recommendations.
8. Return your analysis as a single ReviewResult JSON object.

## Contract Text

${contractText}`;
}
