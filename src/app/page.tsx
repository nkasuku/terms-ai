'use client';

import { useState, useCallback } from 'react';
import type { ReviewMode, LLMProvider, ReviewResult } from '@/lib/types';
import ContractUpload from '@/components/ContractUpload';
import ReviewTypeSelector from '@/components/ReviewTypeSelector';
import ProviderSelector from '@/components/ProviderSelector';
import ReviewOutput from '@/components/ReviewOutput';

export default function HomePage() {
  const [content, setContent] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [mode, setMode] = useState<ReviewMode>('full-review');
  const [provider, setProvider] = useState<LLMProvider>('openai');
  const [save, setSave] = useState(true);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReviewResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!content.trim() && !selectedFile) {
      setError('Please paste contract text or upload a file.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      let res: Response;

      const isBinaryFile =
        selectedFile &&
        (selectedFile.name.endsWith('.docx') || selectedFile.name.endsWith('.pdf'));

      if (isBinaryFile) {
        const formData = new FormData();
        formData.append('file', selectedFile);
        formData.append('mode', mode);
        formData.append('provider', provider);
        formData.append('save', String(save));
        if (selectedFile.name) formData.append('fileName', selectedFile.name);

        res = await fetch('/api/review', { method: 'POST', body: formData });
      } else {
        res = await fetch('/api/review', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content,
            mode,
            provider,
            save,
            fileName: selectedFile?.name,
          }),
        });
      }

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || `Request failed (${res.status})`);
      }

      const data: ReviewResult = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  }, [content, selectedFile, mode, provider, save]);

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {/* Top bar with provider */}
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Contract Review
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Paste or upload a contract, choose a review mode, and let AI analyze it.
          </p>
        </div>
        <ProviderSelector selected={provider} onSelect={setProvider} />
      </div>

      {result ? (
        <div className="space-y-6">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            New Review
          </button>
          <ReviewOutput result={result} />
        </div>
      ) : (
        <div className="space-y-8">
          <ContractUpload
            value={content}
            onChange={setContent}
            onFileSelect={setSelectedFile}
            selectedFile={selectedFile}
          />

          <ReviewTypeSelector selected={mode} onSelect={setMode} />

          {/* Save toggle */}
          <label className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <input
              type="checkbox"
              checked={save}
              onChange={(e) => setSave(e.target.checked)}
              className="h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-zinc-500 dark:border-zinc-600 dark:bg-zinc-800"
            />
            Save this review for later
          </label>

          {/* Error */}
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading || (!content.trim() && !selectedFile)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            {loading ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Analyzing…
              </>
            ) : (
              'Review Contract'
            )}
          </button>
        </div>
      )}
    </div>
  );
}
