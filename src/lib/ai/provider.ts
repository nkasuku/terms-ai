import { createOpenAI } from '@ai-sdk/openai';
import { createAnthropic } from '@ai-sdk/anthropic';
import type { LLMProvider } from '@/lib/types';

const DEFAULT_OPENAI_MODEL = 'gpt-4o';
const DEFAULT_ANTHROPIC_MODEL = 'claude-sonnet-4-20250514';

/**
 * Return a Vercel AI SDK model instance for the given provider.
 * Defaults to OpenAI when no provider is specified.
 */
export function getModel(provider?: LLMProvider) {
  const resolved = provider ?? 'openai';

  switch (resolved) {
    case 'anthropic': {
      const anthropic = createAnthropic({
        apiKey: process.env.ANTHROPIC_API_KEY,
      });
      return anthropic(DEFAULT_ANTHROPIC_MODEL);
    }
    case 'openai':
    default: {
      const openai = createOpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      });
      return openai(DEFAULT_OPENAI_MODEL);
    }
  }
}
