import { NextRequest, NextResponse } from 'next/server';
import { extractionService } from '@/lib/services/extractionService';
import type { Influencer } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { influencers } = body as { influencers: Partial<Influencer>[] };

    if (!influencers || !Array.isArray(influencers)) {
      return NextResponse.json({ error: 'Invalid influencers array' }, { status: 400 });
    }

    const result = await extractionService.enrichInfluencers(influencers);

    return NextResponse.json({
      enrichedInfluencers: result.enrichedInfluencers,
      errors: result.errors,
    });
  } catch (error) {
    console.error('Enrichment API error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Enrichment failed' },
      { status: 500 }
    );
  }
}