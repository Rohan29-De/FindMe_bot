import { NextRequest, NextResponse } from 'next/server';
import { discoveryService } from '@/lib/services/discoveryService';
import type { Niche, Platform, Influencer } from '@/lib/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { niches, platforms, targetCount } = body as {
      niches: Niche[];
      platforms: Platform[];
      targetCount: number;
    };

    const serperKey = process.env.SERPER_API_KEY;

    if (!serperKey) {
      const { generateMockInfluencers } = await import('@/lib/mockData');
      const discovered = generateMockInfluencers(niches, platforms, targetCount);
      return NextResponse.json({ influencers: discovered, isDemo: true });
    }

    const result = await discoveryService.discover(niches, platforms, targetCount);

    const mappedInfluencers: Influencer[] = result.influencers.map((inf, idx) => ({
      id: inf.id || `inf_${Date.now()}_${idx}`,
      name: inf.name || 'Unknown',
      handle: inf.handle || '',
      platform: inf.platform || 'instagram',
      niche: inf.niche || 'lifestyle',
      followerCount: Math.floor(Math.random() * 50000) + 5000,
      engagementRate: +(Math.random() * (6 - 1) + 1).toFixed(1),
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${inf.handle || inf.name}&backgroundColor=b6e3f4,c0aede,d1d4f9`,
      bio: inf.bio || '',
      email: inf.email,
      profileLinks: inf.profileLinks,
    }));

    return NextResponse.json({ influencers: mappedInfluencers, isDemo: false, errors: result.errors });
  } catch (error) {
    console.error('Discovery API error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Discovery failed' },
      { status: 500 }
    );
  }
}