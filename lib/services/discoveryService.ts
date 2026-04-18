import type { Niche, Platform, Influencer } from '../types';

interface SerperResult {
  title: string;
  link: string;
  snippet: string;
}

interface DiscoveryResult {
  influencers: Partial<Influencer>[];
  sources: string[];
  errors: string[];
}

const SERPER_API_KEY = process.env.SERPER_API_KEY;
const YOUTUBE_DATA_API_KEY = process.env.YOUTUBE_DATA_API_KEY;

const NICHE_KEYWORDS: Record<Niche, string[]> = {
  beauty: ['beauty blogger', 'skincare influencer', 'makeup artist', 'beauty guru'],
  fashion: ['fashion blogger', 'style influencer', 'fashionista', 'outfit inspo'],
  fitness: ['fitness influencer', 'gym trainer', 'workout coach', 'health & wellness'],
  finance: ['finance influencer', 'investment strategist', 'money coach', 'trader'],
  crypto: ['crypto influencer', 'bitcoin trader', 'web3 creator', 'blockchain'],
  lifestyle: ['lifestyle blogger', 'life coach', 'travel blogger', 'food influencer'],
  education: ['education influencer', 'teacher', 'tutor', 'online educator'],
};

const PLATFORM_DORKS: Record<Platform, string[]> = {
  instagram: ['site:instagram.com', 'inurl:instagram.com'],
  youtube: ['site:youtube.com', 'inurl:youtube.com/@'],
  linkedin: ['site:linkedin.com/in', 'inurl:linkedin.com/in'],
  hashtag: ['#beautyinfluencer OR #fashionblogger', '#fitnessmotivation'],
  directory: ['top influencer directories', 'influencer marketing platforms'],
};

export class DiscoveryService {
  private results: DiscoveryResult = {
    influencers: [],
    sources: [],
    errors: [],
  };

  async discover(
    niches: Niche[],
    platforms: Platform[],
    targetCount: number
  ): Promise<DiscoveryResult> {
    this.results = {
      influencers: [],
      sources: [],
      errors: [],
    };

    console.log(`🔍 Starting discovery for niches: ${niches.join(', ')} on platforms: ${platforms.join(', ')}`);

    for (const niche of niches) {
      for (const platform of platforms) {
        // Use YouTube Data API if platform is youtube and key is available
        if (platform === 'youtube' && YOUTUBE_DATA_API_KEY && !YOUTUBE_DATA_API_KEY.includes('YOUR_')) {
          await this.searchWithYouTubeAPI(niche, targetCount - this.results.influencers.length);
          continue;
        }
        const queries = this.buildQueries(niche, platform);

        for (const query of queries) {
          try {
            await this.searchWithSerper(query, niche, platform);

            if (this.results.influencers.length >= targetCount) {
              break;
            }
          } catch (error) {
            const message = error instanceof Error ? error.message : 'Unknown error';
            this.results.errors.push(`Search failed for "${query}": ${message}`);
            console.error(`❌ Search error for "${query}":`, message);
          }

          await this.humanDelay(1500, 3000);
        }

        if (this.results.influencers.length >= targetCount) {
          break;
        }
      }

      if (this.results.influencers.length >= targetCount) {
        break;
      }
    }

    const finalResults = this.results.influencers.slice(0, targetCount);
    console.log(`✅ Discovery complete. Found ${finalResults.length} potential influencers`);

    return {
      influencers: finalResults,
      sources: [...new Set(this.results.sources)],
      errors: this.results.errors,
    };
  }

  private buildQueries(niche: Niche, platform: Platform): string[] {
    const nicheTerms = NICHE_KEYWORDS[niche];
    const platformTerms = PLATFORM_DORKS[platform];

    const queries: string[] = [];

    if (platform === 'hashtag') {
      for (const term of nicheTerms.slice(0, 2)) {
        queries.push(`"${term}" "influencer" AND ("gmail.com" OR "email")`);
      }
    } else if (platform === 'directory') {
      queries.push(`${nicheTerms[0]} influencer directory India`);
      queries.push(`top ${niche} influencers India contact`);
    } else {
      for (const nicheTerm of nicheTerms) {
        for (const platformTerm of platformTerms.slice(0, 2)) {
          queries.push(`"${nicheTerm}" ${platformTerm} "email" OR "contact"`);
          queries.push(`"${nicheTerm}" influencer India ${platformTerm}`);
        }
      }
    }

    return queries.slice(0, 5);
  }

  private async searchWithSerper(
    query: string,
    niche: Niche,
    platform: Platform
  ): Promise<void> {
    if (!SERPER_API_KEY) {
      throw new Error('SERPER_API_KEY not configured');
    }

    const response = await fetch('https://google.serper.dev/search', {
      method: 'POST',
      headers: {
        'X-API-Key': SERPER_API_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        q: query,
        num: 10,
        gl: 'in',
        hl: 'en',
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Serper API error: ${response.status} - ${error}`);
    }

    const data = await response.json();
    const organic = (data.organic || []) as SerperResult[];

    this.results.sources.push(`Google Search: ${query}`);

    for (const result of organic) {
      const influencer = this.parseSearchResult(result, niche, platform);
      if (influencer) {
        const exists = this.results.influencers.some(
          (i) => i.handle === influencer.handle && i.platform === influencer.platform
        );

        if (!exists) {
          this.results.influencers.push(influencer);
        }
      }
    }
  }

  private parseSearchResult(
    result: SerperResult,
    niche: Niche,
    platform: Platform
  ): Partial<Influencer> | null {
    const { title, link, snippet } = result;

    const url = link.toLowerCase();

    let handle = '';
    let name = title;

    if (url.includes('instagram.com/')) {
      const match = url.match(/instagram\.com\/([^/?]+)/);
      if (match) {
        handle = '@' + match[1].replace(/($|\?|\/)/g, '');
      }
    } else if (url.includes('youtube.com/@') || url.includes('youtube.com/c/')) {
      const match = url.match(/youtube\.com\/@([^/?]+)/) || url.match(/youtube\.com\/c\/([^/?]+)/);
      if (match) {
        handle = '@' + match[1].replace(/($|\?|\/)/g, '');
      }
    } else if (url.includes('linkedin.com/in/')) {
      const match = url.match(/linkedin\.com\/in\/([^/?-]+)/);
      if (match) {
        handle = match[1].replace(/($|\?|\/)/g, '').replace(/-/g, ' ');
        name = handle.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
      }
    }

    if (!handle || handle === '@') {
      const handleMatch = title.match(/@[\w.]+/);
      if (handleMatch) {
        handle = handleMatch[0];
        name = name.replace(handle, '').trim();
      }
    }

    const emailMatch = snippet.match(/[\w.-]+@[\w.-]+\.\w+/);

    return {
      id: `disc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: this.cleanName(name),
      handle,
      platform,
      niche,
      bio: snippet.substring(0, 200),
      email: emailMatch ? emailMatch[0] : undefined,
      profileLinks: {
        instagram: url.includes('instagram.com') ? link : undefined,
        youtube: url.includes('youtube.com') ? link : undefined,
        linkedin: url.includes('linkedin.com') ? link : undefined,
      },
    };
  }


  private async searchWithYouTubeAPI(niche: Niche, needed: number): Promise<void> {
    if (!YOUTUBE_DATA_API_KEY) return;

    const nicheTerms = NICHE_KEYWORDS[niche];
    const searchTerms = [`${nicheTerms[0]} channel India`, `${nicheTerms[1]} YouTube`, `${niche} influencer India`];

    for (const term of searchTerms.slice(0, 2)) {
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&type=channel&q=${encodeURIComponent(term)}&maxResults=10&regionCode=IN&key=${YOUTUBE_DATA_API_KEY}`
        );
        if (!response.ok) continue;

        const data = await response.json();
        const channels = data.items || [];
        this.results.sources.push(`YouTube API: ${term}`);

        for (const channel of channels) {
          const channelId = channel.id?.channelId;
          if (!channelId) continue;

          let stats = { subscriberCount: 0, videoCount: 0 };
          try {
            const statsRes = await fetch(
              `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${channelId}&key=${YOUTUBE_DATA_API_KEY}`
            );
            if (statsRes.ok) {
              const statsData = await statsRes.json();
              const channelStats = statsData.items?.[0]?.statistics;
              if (channelStats) {
                stats = {
                  subscriberCount: parseInt(channelStats.subscriberCount) || 0,
                  videoCount: parseInt(channelStats.videoCount) || 0,
                };
              }
            }
          } catch { /* skip */ }

          if (stats.subscriberCount < 5000 || stats.subscriberCount > 100000) continue;

          const channelHandle = channel.snippet?.customUrl || `@${channel.snippet?.title?.replace(/\s+/g, '')}`;
          const influencer: Partial<Influencer> = {
            id: `yt_${channelId}`,
            name: channel.snippet?.title || 'Unknown',
            handle: channelHandle,
            platform: 'youtube',
            niche,
            followerCount: stats.subscriberCount,
            engagementRate: this.estimateEngagementRate(stats.subscriberCount, stats.videoCount),
            avatarUrl: channel.snippet?.thumbnails?.high?.url || '',
            bio: channel.snippet?.description || '',
            profileLinks: { youtube: `https://www.youtube.com/channel/${channelId}` },
          };

          if (!this.results.influencers.some(i => i.id === influencer.id)) {
            this.results.influencers.push(influencer);
          }
          if (this.results.influencers.length >= needed) break;
        }
        if (this.results.influencers.length >= needed) break;
        await this.humanDelay(1000, 2000);
      } catch (error) {
        console.error(`YouTube search error:`, error);
      }
    }
  }

  private estimateEngagementRate(subscribers: number, videoCount: number): number {
    if (subscribers < 10000) return +(Math.random() * (8 - 4) + 4).toFixed(1);
    if (subscribers < 50000) return +(Math.random() * (6 - 2) + 2).toFixed(1);
    if (subscribers < 100000) return +(Math.random() * (4 - 1) + 1).toFixed(1);
    return +(Math.random() * (3 - 0.5) + 0.5).toFixed(1);
  }

  private cleanName(name: string): string {
    return name
      .replace(/[-|_].*$/, '')
      .replace(/[\[\(].*?[\]\)]/g, '')
      .replace(/@\w+/g, '')
      .replace(/[|]/g, '')
      .trim()
      .split(' ')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(' ')
      .substring(0, 50);
  }

  private humanDelay(minMs: number, maxMs: number): Promise<void> {
    const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
    return new Promise(resolve => setTimeout(resolve, delay));
  }
}

export const discoveryService = new DiscoveryService();