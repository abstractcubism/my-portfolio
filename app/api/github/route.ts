import { NextResponse } from 'next/server';
import { getContributions, summarize } from '@/lib/github';

// Built once, then refreshed at most once a day (same as the fetch inside).
export const revalidate = 86400;

export async function GET() {
  const data = await getContributions();
  if (!data || data.days.length === 0) return NextResponse.json(null);
  const s = summarize(data);
  return NextResponse.json({
    total: data.total,
    days: data.days,
    activeDays: s.activeDays,
    longest: s.longest,
    best: s.best,
  });
}
