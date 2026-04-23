'use client';

import type { LLMProvider } from '@/lib/types';

interface ProviderSelectorProps {
  selected: LLMProvider;
  onSelect: (provider: LLMProvider) => void;
}

const providers: { value: LLMProvider; label: string }[] = [
  { value: 'openai', label: 'OpenAI' },
  { value: 'anthropic', label: 'Anthropic' },
];

export default function ProviderSelector({
  selected,
  onSelect,
}: ProviderSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <label
        htmlFor="provider-select"
        className="text-xs font-medium text-zinc-500 dark:text-zinc-400"
      >
        Model
      </label>
      <select
        id="provider-select"
        value={selected}
        onChange={(e) => onSelect(e.target.value as LLMProvider)}
        className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 shadow-sm focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:focus:border-zinc-500 dark:focus:ring-zinc-700"
      >
        {providers.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
