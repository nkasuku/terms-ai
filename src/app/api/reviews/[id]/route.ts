import { NextRequest, NextResponse } from 'next/server';
import { loadReview } from '@/lib/storage/review-store';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const review = await loadReview(id);

    if (!review) {
      return NextResponse.json({ error: 'Review not found' }, { status: 404 });
    }

    return NextResponse.json(review);
  } catch (error) {
    console.error('Load review error:', error);
    return NextResponse.json({ error: 'Failed to load review' }, { status: 500 });
  }
}
