import { NextRequest, NextResponse } from 'next/server';
import { analyzeImage } from '@/lib/gemini';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic'];

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('image');

  if (!file || !(file instanceof Blob)) {
    return NextResponse.json({ error: 'image field is required' }, { status: 400 });
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json(
      { error: `Unsupported image type: ${file.type}` },
      { status: 400 }
    );
  }

  try {
    const buffer = await file.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    const foods = await analyzeImage(base64, file.type);
    return NextResponse.json({ foods });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gemini request failed';
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
