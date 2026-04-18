'use client';

import { Influencer, NICHE_LABELS, PLATFORM_LABELS } from '@/lib/types';
import { ExternalLink, Mail, MessageSquare, Download } from 'lucide-react';

interface InfluencerCardProps {
  influencer: Influencer;
  onViewDetails: (influencer: Influencer) => void;
  onGenerateOutreach: (influencer: Influencer) => void;
}

function formatFollowers(count: number): string {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
}

const platformColors: Record<string, string> = {
  instagram: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  youtube: 'bg-red-500/20 text-red-400 border-red-500/30',
  linkedin: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  hashtag: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  directory: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
};

function getProfileUrl(influencer: Influencer): string {
  if (influencer.profileLinks?.instagram) return influencer.profileLinks.instagram;
  if (influencer.profileLinks?.youtube) return influencer.profileLinks.youtube;
  if (influencer.profileLinks?.linkedin) return influencer.profileLinks.linkedin;

  const handle = influencer.handle?.replace('@', '') || '';
  if (handle && influencer.platform === 'instagram') {
    return `https://instagram.com/${handle}`;
  }
  if (handle && influencer.platform === 'youtube') {
    return `https://youtube.com/@${handle}`;
  }
  if (handle && influencer.platform === 'linkedin') {
    return `https://linkedin.com/in/${handle}`;
  }
  return '#';
}

export default function InfluencerCard({
  influencer,
  onViewDetails,
  onGenerateOutreach,
}: InfluencerCardProps) {
  const profileUrl = getProfileUrl(influencer);
  const hasValidProfileUrl = profileUrl !== '#';

  return (
    <div className="group relative rounded-2xl bg-[#12121A] border border-[#1E1E2E] p-5 hover:border-orange-500/20 hover:shadow-[0_0_30px_rgba(249,115,22,0.1)] transition-all duration-300">
      <div className="flex items-start gap-4">
        <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="shrink-0">
          <img
            src={influencer.avatarUrl}
            alt={influencer.name}
            className="w-14 h-14 rounded-xl bg-[#1E1E2E] hover:ring-2 hover:ring-orange-500/50 transition-all"
          />
        </a>
        <div className="flex-1 min-w-0">
          <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="hover:text-orange-400 transition-colors">
            <h4 className="text-white font-semibold font-outfit truncate">{influencer.name}</h4>
          </a>
          <p className="text-sm text-slate-400 truncate">{influencer.handle}</p>
          <div className="flex items-center gap-2 mt-2">
            <span
              className={`px-2 py-0.5 rounded-md text-xs border ${
                platformColors[influencer.platform] || platformColors.directory
              }`}
            >
              {PLATFORM_LABELS[influencer.platform]}
            </span>
            <span className="px-2 py-0.5 rounded-md text-xs bg-orange-500/10 text-orange-400 border border-orange-500/20">
              {NICHE_LABELS[influencer.niche]}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-[#1E1E2E]">
        <div className="text-center">
          <p className="text-xs text-slate-500">Followers</p>
          <p className="text-sm font-mono text-white font-semibold">
            {formatFollowers(influencer.followerCount)}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500">Engagement</p>
          <p className="text-sm font-mono text-cyan-400 font-semibold">
            {influencer.engagementRate}%
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-slate-500">Fit Score</p>
          <p
            className={`text-sm font-mono font-semibold ${
              (influencer.brandFitScore || 0) >= 80
                ? 'text-emerald-400'
                : (influencer.brandFitScore || 0) >= 60
                ? 'text-yellow-400'
                : 'text-red-400'
            }`}
          >
            {influencer.brandFitScore || 0}
          </p>
        </div>
      </div>

      {influencer.enriched && (
        <div className="mt-3 flex items-center gap-1 text-xs text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          Enriched
          {influencer.email && <span className="text-slate-500 ml-1">• Email added</span>}
        </div>
      )}

      {influencer.outreachGenerated && (
        <div className="mt-2 flex items-center gap-1 text-xs text-cyan-400">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          Outreach generated
        </div>
      )}

      <div className="flex gap-2 mt-4">
        {hasValidProfileUrl ? (
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2 px-3 rounded-lg bg-[#1E1E2E] hover:bg-[#2A2A3E] text-slate-300 text-sm flex items-center justify-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Profile
          </a>
        ) : (
          <button
            onClick={() => onViewDetails(influencer)}
            className="flex-1 py-2 px-3 rounded-lg bg-[#1E1E2E] hover:bg-[#2A2A3E] text-slate-300 text-sm flex items-center justify-center gap-1.5 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Profile
          </button>
        )}
        <button
          onClick={() => onGenerateOutreach(influencer)}
          disabled={!influencer.enriched}
          className={`flex-1 py-2 px-3 rounded-lg text-sm flex items-center justify-center gap-1.5 transition-colors ${
            influencer.enriched
              ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:shadow-[0_0_15px_rgba(249,115,22,0.3)]'
              : 'bg-[#1E1E2E] text-slate-500 cursor-not-allowed'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          Generate
        </button>
      </div>
    </div>
  );
}