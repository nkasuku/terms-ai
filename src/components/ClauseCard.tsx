'use client';

import { useState } from 'react';
import type { ClauseAnalysis } from '@/lib/types';
import RiskBadge from './RiskBadge';

interface ClauseCardProps {
  clause: ClauseAnalysis;
  defaultExpanded?: boolean;
}

function Section({
  title,
  children,
  variant,
}: {
  title: string;
  children: React.ReactNode;
  variant?: 'quote' | 'highlight' | 'default';
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border-t border-zinc-100 dark:border-zinc-800">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
      >
        {title}
        <svg
          className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>
      {open && (
        <div className="px-5 pb-4">
          {variant === 'quote' ? (
            <blockquote className="rounded-lg border-l-4 border-zinc-300 bg-zinc-50 px-4 py-3 text-sm leading-relaxed text-zinc-700 italic dark:border-zinc-600 dark:bg-zinc-800/50 dark:text-zinc-300">
              {children}
            </blockquote>
          ) : variant === 'highlight' ? (
            <div className="rounded-lg bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-emerald-900 dark:bg-emerald-900/20 dark:text-emerald-200">
              {children}
            </div>
          ) : (
            <div className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              {children}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ClauseCard({ clause, defaultExpanded = false }: ClauseCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900">
      {/* Header */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
      >
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            {clause.clauseTitle}
          </h3>
          <RiskBadge level={clause.riskLevel} />
        </div>
        <svg
          className={`h-5 w-5 shrink-0 text-zinc-400 transition-transform ${
            expanded ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
      </button>

      {expanded && (
        <div>
          <Section title="Original Text" variant="quote">
            {clause.originalText}
          </Section>
          <Section title="Issue">
            {clause.issue}
          </Section>
          <Section title="Proposed Revision" variant="highlight">
            {clause.proposedRevision}
          </Section>
          <Section title="Reasoning">
            {clause.reasoning}
          </Section>
        </div>
      )}
    </div>
  );
}
