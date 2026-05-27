import { NextRequest, NextResponse } from 'next/server';
import { analyzeTextQuery } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  const { query } = await req.json();

  if (!query || typeof query !== 'string' || query.trim().length === 0) {
    return NextResponse.json({ error: 'query is required' }, { status: 400 });
  }

  try {
    const foods = await analyzeTextQuery(query.trim());
    return NextResponse.json({ foods });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gemini request failed';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
