import Link from 'next/link';
import type { StoredReview } from '@/lib/types';
import RiskBadge from '@/components/RiskBadge';

const MODE_LABELS: Record<string, string> = {
  'full-review': 'Full Review',
  'clause-by-clause': 'Clause-by-Clause',
  redline: 'Redline',
  'provision-drafter': 'Provision Drafter',
};

async function getReviews(): Promise<StoredReview[]> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/reviews`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export default async function ReviewsPage() {
  const reviews = await getReviews();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Past Reviews
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Previously saved contract analyses.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          ← New Review
        </Link>
      </div>

      {reviews.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-white px-6 py-16 text-center dark:border-zinc-700 dark:bg-zinc-900">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            No saved reviews yet. Run a review with &ldquo;Save&rdquo; enabled to
            see it here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {reviews.map((review) => (
            <Link
              key={review.id}
              href={`/reviews/${review.id}`}
              className="block rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-600"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {new Date(review.timestamp).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                    <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                      {MODE_LABELS[review.mode] || review.mode}
                    </span>
                    {review.inputFileName && (
                      <span className="text-xs text-zinc-400 dark:text-zinc-500">
                        {review.inputFileName}
                      </span>
                    )}
                  </div>
                  <p className="line-clamp-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {review.result.executiveSummary}
                  </p>
                </div>
                <RiskBadge level={review.result.overallRiskLevel} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
