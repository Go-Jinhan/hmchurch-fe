import { NextRequest, NextResponse } from 'next/server';
import { lookupBibleVerse } from '@/lib/bible/bible-service';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (!query) {
    return NextResponse.json({ error: 'Query parameter q is required' }, { status: 400 });
  }

  try {
    const result = lookupBibleVerse(query);

    if (!result) {
      return NextResponse.json(
        { error: 'Verse not found', query },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        query,
        result,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=31536000, max-age=31536000, immutable',
        },
      }
    );
  } catch (error: any) {
    console.error('Error looking up Bible verse:', error);
    return NextResponse.json(
      { error: 'Internal server error', message: error.message },
      { status: 500 }
    );
  }
}
