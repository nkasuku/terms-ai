/**
 * Prompt for the "redline" mode.
 *
 * Focuses on generating before/after comparisons for every clause that needs
 * revision. The proposedRevision field contains the full rewritten clause.
 */
export function getRedlinePrompt(contractText: string): string {
  return `Generate a redline-style review of the following contract.

## Instructions

1. Read the entire contract and identify every clause.
2. For each clause that requires changes:
   - Set **originalText** to the exact original wording.
   - Set **proposedRevision** to the complete rewritten clause. Do not use diff notation—write out the full replacement text.
   - Explain the change in **reasoning**, referencing the specific drafting principles that motivated it.
   - Assign a **riskLevel** based on the severity of the original issue.
3. For clauses that need no changes, you may omit them from the clauses array or include them with riskLevel "low" and proposedRevision identical to originalText.
4. Prioritize substantive legal and risk issues over purely stylistic ones.
5. Provide an executive summary highlighting the most important proposed changes.
6. Rate the original drafting quality from 1 to 10.
7. List recommendations for the overall agreement.
8. Return the analysis as a single ReviewResult JSON object.

## Contract Text

${contractText}`;
}
