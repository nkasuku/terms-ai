export type RiskLevel = 'high' | 'medium' | 'low';
export type ReviewMode =
  | 'full-review'
  | 'clause-by-clause'
  | 'redline'
  | 'provision-drafter';
export type LLMProvider = 'openai' | 'anthropic';

export interface ReviewRequest {
  content: string;
  mode: ReviewMode;
  provider?: LLMProvider;
  /** Additional instructions or context for the review. */
  context?: string;
}

export interface ClauseAnalysis {
  clauseTitle: string;
  originalText: string;
  riskLevel: RiskLevel;
  issue: string;
  proposedRevision: string;
  reasoning: string;
}

export interface ReviewResult {
  executiveSummary: string;
  overallRiskLevel: RiskLevel;
  clauses: ClauseAnalysis[];
  /** Drafting quality on a 1–10 scale. */
  draftingQualityScore: number;
  draftingQualityNotes: string;
  recommendations: string[];
}

export interface StoredReview {
  id: string;
  timestamp: string;
  mode: ReviewMode;
  inputFileName?: string;
  result: ReviewResult;
  originalContent: string;
}
