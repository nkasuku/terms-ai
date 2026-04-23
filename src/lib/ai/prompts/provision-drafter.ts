/**
 * Prompt for the "provision-drafter" mode.
 *
 * Given a plain-language description, draft a contract provision that follows
 * all eight drafting principles. Returns a ReviewResult with a single clause.
 */
export function getProvisionDrafterPrompt(description: string): string {
  return `Draft a contract provision based on the following description.

## Instructions

1. Read the plain-language description below.
2. Draft a complete, production-ready contract provision that accomplishes what the description requests.
3. Follow all eight drafting principles strictly—plain language, active voice, short sentences, etc.
4. Return a ReviewResult JSON object with:
   - **executiveSummary** — A brief explanation of the drafted provision and its intended effect.
   - **overallRiskLevel** — The inherent risk level of this type of provision.
   - **clauses** — A single-element array containing one ClauseAnalysis:
     - **clauseTitle** — A short title derived from the description.
     - **originalText** — Empty string (there is no original text to compare against).
     - **riskLevel** — The risk level of the drafted provision.
     - **issue** — "N/A — newly drafted provision."
     - **proposedRevision** — The full drafted provision text.
     - **reasoning** — Why you structured the provision this way and which drafting principles informed your choices.
   - **draftingQualityScore** — Rate your own draft from 1 to 10.
   - **draftingQualityNotes** — Explain the score.
   - **recommendations** — Any caveats, optional enhancements, or things the user should discuss with counterparty.

## Description

${description}`;
}
