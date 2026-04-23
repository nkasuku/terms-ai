import { mkdir, writeFile, readFile, readdir, stat } from 'fs/promises';
import path from 'path';
import type { StoredReview } from '@/lib/types';
import type { ReviewMetadata } from './types';

const REVIEWS_DIR = path.join(process.cwd(), 'reviews');

function generateId(content: string): string {
  const date = new Date().toISOString().slice(0, 10);
  const slug = content
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 4)
    .join('-')
    .slice(0, 40)
    || 'review';
  return `${date}-${slug}`;
}

export async function saveReview(review: StoredReview): Promise<void> {
  const reviewDir = path.join(REVIEWS_DIR, review.id);

  await mkdir(reviewDir, { recursive: true });

  const metadata: ReviewMetadata = {
    id: review.id,
    timestamp: review.timestamp,
    mode: review.mode,
    inputFileName: review.inputFileName,
    overallRiskLevel: review.result.overallRiskLevel,
    executiveSummary: review.result.executiveSummary,
  };

  await Promise.all([
    writeFile(path.join(reviewDir, 'input.md'), review.originalContent, 'utf-8'),
    writeFile(path.join(reviewDir, 'review.json'), JSON.stringify(review.result, null, 2), 'utf-8'),
    writeFile(path.join(reviewDir, 'metadata.json'), JSON.stringify(metadata, null, 2), 'utf-8'),
  ]);
}

export async function loadReview(id: string): Promise<StoredReview | null> {
  const reviewDir = path.join(REVIEWS_DIR, id);

  try {
    const [inputContent, reviewJson, metadataJson] = await Promise.all([
      readFile(path.join(reviewDir, 'input.md'), 'utf-8'),
      readFile(path.join(reviewDir, 'review.json'), 'utf-8'),
      readFile(path.join(reviewDir, 'metadata.json'), 'utf-8'),
    ]);

    const result = JSON.parse(reviewJson);
    const metadata: ReviewMetadata = JSON.parse(metadataJson);

    return {
      id: metadata.id,
      timestamp: metadata.timestamp,
      mode: metadata.mode as StoredReview['mode'],
      inputFileName: metadata.inputFileName,
      result,
      originalContent: inputContent,
    };
  } catch {
    return null;
  }
}

export async function listReviews(): Promise<ReviewMetadata[]> {
  try {
    const entries = await readdir(REVIEWS_DIR);
    const metadataList: ReviewMetadata[] = [];

    for (const entry of entries) {
      const entryPath = path.join(REVIEWS_DIR, entry);
      try {
        const stats = await stat(entryPath);
        if (!stats.isDirectory()) continue;

        const metadataPath = path.join(entryPath, 'metadata.json');
        const raw = await readFile(metadataPath, 'utf-8');
        metadataList.push(JSON.parse(raw));
      } catch {
        // Skip entries without valid metadata
      }
    }

    return metadataList.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  } catch {
    return [];
  }
}

export { generateId };
