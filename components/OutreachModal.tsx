'use client';

import { useState } from 'react';
import { Influencer, CollaborationType, COLLABORATION_LABELS } from '@/lib/types';
import { X, Copy, Check, Mail, MessageSquare, ExternalLink, Loader2 } from 'lucide-react';
import { generateOutreachWithGROQ, countWords } from '@/lib/api';

interface OutreachModalProps {
  influencer: Influencer;
  onClose: () => void;
  onGenerated: (influencer: Influencer, email: string, dm: string) => void;
}

export default function OutreachModal({
  influencer,
  onClose,
  onGenerated,
}: OutreachModalProps) {
  const [collaborationType, setCollaborationType] = useState<CollaborationType>('paid_sponsorship');
  const [isGenerating, setIsGenerating] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [dmCopied, setDmCopied] = useState(false);

  const copyToClipboard = async (text: string, type: 'email' | 'dm') => {
    await navigator.clipboard.writeText(text);
    if (type === 'email') {
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } else {
      setDmCopied(true);
      setTimeout(() => setDmCopied(false), 2000);
    }
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateOutreachWithGROQ(influencer, collaborationType);
      onGenerated(influencer, result.email, result.dm);
    } catch (error) {
      console.error('Failed to generate outreach:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const formatFollowers = (count: number): string => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  const colabTypes: CollaborationType[] = ['paid_sponsorship', 'affiliate', 'ugc', 'ambassador', 'barter'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0A0A0F] border border-[#1E1E2E] rounded-2xl shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between p-5 border-b border-[#1E1E2E] bg-[#0A0A0F] z-10">
          <div className="flex items-center gap-3">
            <img
              src={influencer.avatarUrl}
              alt={influencer.name}
              className="w-12 h-12 rounded-xl"
            />
            <div>
              <h3 className="text-lg font-bold text-white font-outfit">{influencer.name}</h3>
              <p className="text-sm text-slate-400">{influencer.handle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#1E1E2E] transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="p-5 space-y-6">
          <div className="p-4 rounded-xl bg-[#12121A] border border-[#1E1E2E]">
            <h4 className="text-sm font-semibold text-slate-400 mb-3">INFLUENCER DETAILS</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-xs text-slate-500">Followers</p>
                <p className="text-white font-mono">{formatFollowers(influencer.followerCount)}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Engagement</p>
                <p className="text-cyan-400 font-mono">{influencer.engagementRate}%</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Platform</p>
                <p className="text-white capitalize">{influencer.platform}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Fit Score</p>
                <p className="text-emerald-400 font-mono">{influencer.brandFitScore}</p>
              </div>
            </div>

            {influencer.email && (
              <div className="mt-3 pt-3 border-t border-[#1E1E2E] flex items-center gap-2">
                <Mail className="w-4 h-4 text-slate-500" />
                <span className="text-sm text-orange-400">{influencer.email}</span>
              </div>
            )}

            {influencer.contentThemes && (
              <div className="mt-3 flex flex-wrap gap-2">
                {influencer.contentThemes.map((theme) => (
                  <span
                    key={theme}
                    className="px-2 py-1 rounded-md text-xs bg-orange-500/10 text-orange-400 border border-orange-500/20"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            )}
          </div>

          {!influencer.email && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <p className="text-sm text-red-400">
                ⚠️ This profile is not enriched. Please enrich it first to generate outreach.
              </p>
            </div>
          )}

          <div>
            <label className="text-sm text-slate-400 mb-2 block">Collaboration Type</label>
            <div className="flex flex-wrap gap-2">
              {colabTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => setCollaborationType(type)}
                  className={`
                    px-3 py-2 rounded-lg text-sm transition-all
                    ${
                      collaborationType === type
                        ? 'bg-orange-500 text-white'
                        : 'bg-[#1E1E2E] text-slate-400 hover:text-white'
                    }
                  `}
                >
                  {COLLABORATION_LABELS[type]}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleGenerate}
            disabled={!influencer.enriched || isGenerating}
            className={`
              w-full py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2
              transition-all duration-200
              ${
                !influencer.enriched
                  ? 'bg-[#1E1E2E] text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:scale-[1.02]'
              }
            `}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating with GROQ...
              </>
            ) : (
              <>
                <MessageSquare className="w-4 h-4" />
                Generate Personalized Outreach
              </>
            )}
          </button>

          {influencer.emailOutreach && influencer.dmOutreach && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#12121A] border border-[#1E1E2E]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-orange-400" />
                    <h4 className="text-sm font-semibold text-white">Email Pitch</h4>
                    <span className="text-xs text-slate-500 font-mono">
                      ({countWords(influencer.emailOutreach)} words)
                    </span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(influencer.emailOutreach!, 'email')}
                    className="p-1.5 rounded-lg hover:bg-[#1E1E2E] transition-colors"
                  >
                    {emailCopied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                  {influencer.emailOutreach}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#12121A] border border-[#1E1E2E]">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-cyan-400" />
                    <h4 className="text-sm font-semibold text-white">Instagram DM</h4>
                    <span className="text-xs text-slate-500 font-mono">
                      ({countWords(influencer.dmOutreach!)} words)
                    </span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(influencer.dmOutreach!, 'dm')}
                    className="p-1.5 rounded-lg hover:bg-[#1E1E2E] transition-colors"
                  >
                    {dmCopied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {influencer.dmOutreach}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}