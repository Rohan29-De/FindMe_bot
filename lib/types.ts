export type Niche = 'beauty' | 'fashion' | 'fitness' | 'finance' | 'crypto' | 'lifestyle' | 'education';
export type Platform = 'instagram' | 'youtube' | 'linkedin' | 'hashtag' | 'directory';
export type CollaborationType = 'paid_sponsorship' | 'affiliate' | 'ugc' | 'ambassador' | 'barter';
export type Geography = 'north' | 'south' | 'east' | 'west' | 'all';
export type PipelineStage = 'discovery' | 'filter' | 'enrich' | 'generate';
export type StageStatus = 'idle' | 'running' | 'complete' | 'error';

export interface Influencer {
  id: string;
  name: string;
  handle: string;
  platform: Platform;
  niche: Niche;
  followerCount: number;
  engagementRate: number;
  avatarUrl: string;
  bio: string;
  email?: string;
  avgLikes?: number;
  avgComments?: number;
  contentThemes?: string[];
  profileLinks?: {
    instagram?: string;
    youtube?: string;
    linkedin?: string;
    website?: string;
  };
  geography?: Geography;
  brandFitScore?: number;
  enriched?: boolean;
  outreachGenerated?: boolean;
  emailOutreach?: string;
  dmOutreach?: string;
}

export interface DiscoveryConfig {
  niches: Niche[];
  platforms: Platform[];
  targetCount: number;
}

export interface FilterConfig {
  followerMin: number;
  followerMax: number;
  engagementMin: number;
  brandFitCriteria: string[];
  geography: Geography;
}

export interface OutreachConfig {
  collaborationType: CollaborationType;
}

export interface PipelineState {
  stage: PipelineStage;
  status: StageStatus;
  influencers: Influencer[];
  filteredCount: number;
  enrichedCount: number;
}

export const NICHE_LABELS: Record<Niche, string> = {
  beauty: 'Beauty',
  fashion: 'Fashion',
  fitness: 'Fitness',
  finance: 'Finance',
  crypto: 'Crypto',
  lifestyle: 'Lifestyle',
  education: 'Education',
};

export const PLATFORM_LABELS: Record<Platform, string> = {
  instagram: 'Instagram',
  youtube: 'YouTube',
  linkedin: 'LinkedIn',
  hashtag: 'Hashtag-based',
  directory: 'Public Directory',
};

export const COLLABORATION_LABELS: Record<CollaborationType, string> = {
  paid_sponsorship: 'Paid Sponsorship',
  affiliate: 'Affiliate Campaign',
  ugc: 'UGC Creation',
  ambassador: 'Brand Ambassador',
  barter: 'Barter Collaboration',
};

export const GEOGRAPHY_LABELS: Record<Geography, string> = {
  north: 'North India',
  south: 'South India',
  east: 'East India',
  west: 'West India',
  all: 'All India',
};