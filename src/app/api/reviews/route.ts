import { NextResponse } from 'next/server';
import { listReviews } from '@/lib/storage/review-store';

export async function GET() {
  try {
    const reviews = await listReviews();
    return NextResponse.json(reviews);
  } catch (error) {
    console.error('List reviews error:', error);
    return NextResponse.json({ error: 'Failed to list reviews' }, { status: 500 });
  }
}
