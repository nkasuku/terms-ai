'use client';

import { useCallback } from 'react';
import type { ReviewResult } from '@/lib/types';
import RiskBadge from './RiskBadge';
import ClauseCard from './ClauseCard';
import RedlineView from './RedlineView';

interface ReviewOutputProps {
  result: ReviewResult;
}

function QualityMeter({ score }: { score: number }) {
  const pct = Math.min(Math.max(score, 0), 10) * 10;
  const color =
    score >= 7
      ? 'bg-emerald-500'
      : score >= 4
        ? 'bg-amber-500'
        : 'bg-red-500';

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Drafting Quality
        </span>
        <span className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
          {score}
          <span className="text-sm font-normal text-zinc-400">/10</span>
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
        <div
          className={`h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function resultToMarkdown(r: ReviewResult): string {
  const lines: string[] = [];
  lines.push('# Contract Review Results\n');
  lines.push(`**Overall Risk Level:** ${r.overallRiskLevel.toUpperCase()}\n`);
  lines.push(`**Drafting Quality:** ${r.draftingQualityScore}/10\n`);
  lines.push('## Executive Summary\n');
  lines.push(r.executiveSummary + '\n');

  if (r.draftingQualityNotes) {
    lines.push('## Drafting Quality Notes\n');
    lines.push(r.draftingQualityNotes + '\n');
  }

  if (r.recommendations.length) {
    lines.push('## Recommendations\n');
    r.recommendations.forEach((rec, i) => lines.push(`${i + 1}. ${rec}`));
    lines.push('');
  }

  if (r.clauses.length) {
    lines.push('## Clause Analysis\n');
    r.clauses.forEach((c) => {
      lines.push(`### ${c.clauseTitle} (${c.riskLevel.toUpperCase()} risk)\n`);
      lines.push(`**Original:** ${c.originalText}\n`);
      lines.push(`**Issue:** ${c.issue}\n`);
      lines.push(`**Proposed Revision:** ${c.proposedRevision}\n`);
      lines.push(`**Reasoning:** ${c.reasoning}\n`);
    });
  }

  return lines.join('\n');
}

export default function ReviewOutput({ result }: ReviewOutputProps) {
  const handleCopy = useCallback(() => {
    const md = resultToMarkdown(result);
    navigator.clipboard.writeText(md);
  }, [result]);

  return (
    <div className="space-y-8">
      {/* Header row */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            Review Results
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            AI-generated analysis — always verify with qualified counsel.
          </p>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5A3.375 3.375 0 006.375 7.5H6"
            />
          </svg>
          Copy as Markdown
        </button>
      </div>

      {/* Executive Summary */}
      <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
        <div className="mb-4 flex items-center gap-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Executive Summary
          </h3>
          <RiskBadge level={result.overallRiskLevel} />
        </div>
        <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          {result.executiveSummary}
        </p>
      </div>

      {/* Quality + Recommendations */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
          <QualityMeter score={result.draftingQualityScore} />
          {result.draftingQualityNotes && (
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {result.draftingQualityNotes}
            </p>
          )}
        </div>

        {result.recommendations.length > 0 && (
          <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-700 dark:bg-zinc-900">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Recommendations
            </h3>
            <ul className="space-y-2">
              {result.recommendations.map((rec, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Clause Analysis */}
      {result.clauses.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Clause Analysis ({result.clauses.length})
          </h3>

          {/* Redline views for clauses with revisions */}
          {result.clauses
            .filter((c) => c.proposedRevision && c.originalText)
            .map((clause, i) => (
              <RedlineView
                key={`redline-${i}`}
                original={clause.originalText}
                revised={clause.proposedRevision}
                title={clause.clauseTitle}
              />
            ))}

          {/* Detailed clause cards */}
          {result.clauses.map((clause, i) => (
            <ClauseCard key={i} clause={clause} defaultExpanded={i === 0} />
          ))}
        </div>
      )}
    </div>
  );
}
