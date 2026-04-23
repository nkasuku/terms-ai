import { NextRequest, NextResponse } from 'next/server';
import { generateText } from 'ai';
import mammoth from 'mammoth';
import { PDFParse } from 'pdf-parse';
import { getModel } from '@/lib/ai/provider';
import { getSystemPrompt } from '@/lib/ai/prompts/system';
import { getFullReviewPrompt } from '@/lib/ai/prompts/full-review';
import { getClauseReviewPrompt } from '@/lib/ai/prompts/clause-review';
import { getRedlinePrompt } from '@/lib/ai/prompts/redline';
import { getProvisionDrafterPrompt } from '@/lib/ai/prompts/provision-drafter';
import { parseReviewOutput } from '@/lib/ai/parser';
import { loadKnowledgeBase } from '@/lib/contracts/knowledge-base';
import { saveReview, generateId } from '@/lib/storage/review-store';
import type { ReviewMode, LLMProvider, StoredReview } from '@/lib/types';

const VALID_MODES: ReviewMode[] = ['full-review', 'clause-by-clause', 'redline', 'provision-drafter'];

function getPromptForMode(mode: ReviewMode, content: string): string {
  switch (mode) {
    case 'full-review':
      return getFullReviewPrompt(content);
    case 'clause-by-clause':
      return getClauseReviewPrompt(content);
    case 'redline':
      return getRedlinePrompt(content);
    case 'provision-drafter':
      return getProvisionDrafterPrompt(content);
  }
}

async function extractTextFromFile(
  file: File
): Promise<{ text: string; fileName: string }> {
  const fileName = file.name;
  const ext = fileName.split('.').pop()?.toLowerCase();

  if (ext === 'txt' || ext === 'md') {
    return { text: await file.text(), fileName };
  }

  if (ext === 'docx') {
    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await mammoth.extractRawText({ buffer });
    return { text: result.value, fileName };
  }

  if (ext === 'pdf') {
    const buffer = Buffer.from(await file.arrayBuffer());
    const parser = new PDFParse({ data: buffer });
    const result = await parser.getText();
    return { text: result.text, fileName };
  }

  throw new Error(`Unsupported file type: .${ext}. Supported: .txt, .md, .docx, .pdf`);
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get('content-type') || '';
    let content: string;
    let mode: ReviewMode;
    let provider: LLMProvider | undefined;
    let fileName: string | undefined;
    let shouldSave = false;

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      const file = formData.get('file') as File | null;
      const modeField = formData.get('mode') as string | null;
      const providerField = formData.get('provider') as string | null;
      const saveField = formData.get('save') as string | null;

      if (!file) {
        return NextResponse.json({ error: 'No file provided' }, { status: 400 });
      }
      if (!modeField || !VALID_MODES.includes(modeField as ReviewMode)) {
        return NextResponse.json(
          { error: `Invalid mode. Must be one of: ${VALID_MODES.join(', ')}` },
          { status: 400 }
        );
      }

      const extracted = await extractTextFromFile(file);
      content = extracted.text;
      fileName = extracted.fileName;
      mode = modeField as ReviewMode;
      provider = providerField as LLMProvider | undefined;
      shouldSave = saveField === 'true';
    } else {
      const body = await request.json();

      if (!body.content || typeof body.content !== 'string') {
        return NextResponse.json({ error: 'content is required and must be a string' }, { status: 400 });
      }
      if (!body.mode || !VALID_MODES.includes(body.mode)) {
        return NextResponse.json(
          { error: `Invalid mode. Must be one of: ${VALID_MODES.join(', ')}` },
          { status: 400 }
        );
      }

      content = body.content;
      mode = body.mode;
      provider = body.provider;
      fileName = body.fileName;
      shouldSave = body.save === true;
    }

    if (!content.trim()) {
      return NextResponse.json({ error: 'Content cannot be empty' }, { status: 400 });
    }

    const knowledgeContext = await loadKnowledgeBase();
    const systemPrompt = getSystemPrompt(knowledgeContext);
    const userPrompt = getPromptForMode(mode, content);
    const model = getModel(provider);

    const { text: rawOutput } = await generateText({
      model,
      system: systemPrompt,
      prompt: userPrompt,
    });

    const result = parseReviewOutput(rawOutput);

    if (shouldSave) {
      const id = generateId(fileName || content);
      const storedReview: StoredReview = {
        id,
        timestamp: new Date().toISOString(),
        mode,
        inputFileName: fileName,
        result,
        originalContent: content,
      };
      await saveReview(storedReview);
      return NextResponse.json({ ...result, reviewId: id });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Review API error:', error);
    const message = error instanceof Error ? error.message : 'An unexpected error occurred';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
