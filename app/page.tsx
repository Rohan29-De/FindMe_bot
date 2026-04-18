'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Pipeline from '@/components/Pipeline';
import StageCard from '@/components/StageCard';
import Filters from '@/components/Filters';
import InfluencerCard from '@/components/InfluencerCard';
import OutreachModal from '@/components/OutreachModal';
import {
  Influencer,
  Niche,
  Platform,
  PipelineStage,
  StageStatus,
  DiscoveryConfig,
  FilterConfig,
  NICHE_LABELS,
  PLATFORM_LABELS,
} from '@/lib/types';
import { filterInfluencers } from '@/lib/mockData';
import { Loader2, AlertTriangle } from 'lucide-react';

export default function Home() {
  const [activeStage, setActiveStage] = useState<PipelineStage>('discovery');
  const [stageStatuses, setStageStatuses] = useState<Record<PipelineStage, StageStatus>>({
    discovery: 'idle',
    filter: 'idle',
    enrich: 'idle',
    generate: 'idle',
  });
  const [influencers, setInfluencers] = useState<Influencer[]>([]);
  const [filteredInfluencers, setFilteredInfluencers] = useState<Influencer[]>([]);
  const [enrichedInfluencers, setEnrichedInfluencers] = useState<Influencer[]>([]);
  const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null);

  const [discoveryConfig, setDiscoveryConfig] = useState<DiscoveryConfig>({
    niches: ['beauty'],
    platforms: ['instagram'],
    targetCount: 20,
  });

  const [filterConfig, setFilterConfig] = useState<FilterConfig>({
    followerMin: 5000,
    followerMax: 100000,
    engagementMin: 1,
    brandFitCriteria: [],
    geography: 'all',
  });

  useEffect(() => {
    const counts = getStageCounts();
    setStageData([
      { id: 'discovery' as PipelineStage, label: 'Discovery', status: stageStatuses.discovery, count: influencers.length },
      { id: 'filter' as PipelineStage, label: 'Filter', status: stageStatuses.filter, count: filteredInfluencers.length },
      { id: 'enrich' as PipelineStage, label: 'Enrich', status: stageStatuses.enrich, count: enrichedInfluencers.length },
      { id: 'generate' as PipelineStage, label: 'Generate', status: stageStatuses.generate, count: enrichedInfluencers.filter(i => i.outreachGenerated).length },
    ]);
  }, [stageStatuses, influencers, filteredInfluencers, enrichedInfluencers]);

  const [stageData, setStageData] = useState<Array<{ id: PipelineStage; label: string; status: StageStatus; count: number }>>([
    { id: 'discovery', label: 'Discovery', status: 'idle', count: 0 },
    { id: 'filter', label: 'Filter', status: 'idle', count: 0 },
    { id: 'enrich', label: 'Enrich', status: 'idle', count: 0 },
    { id: 'generate', label: 'Generate', status: 'idle', count: 0 },
  ]);

  const getStageCounts = () => ({
    discovery: influencers.length,
    filter: filteredInfluencers.length,
    enrich: enrichedInfluencers.length,
    generate: enrichedInfluencers.filter(i => i.outreachGenerated).length,
  });

  const runDiscovery = async () => {
    setActiveStage('discovery');
    setStageStatuses((prev) => ({ ...prev, discovery: 'running' }));

 try {
 const response = await fetch('/api/discover', {
   method: 'POST',
   headers: { 'Content-Type': 'application/json' },
   body: JSON.stringify({
     niches: discoveryConfig.niches,
     platforms: discoveryConfig.platforms,
     targetCount: discoveryConfig.targetCount,
   }),
 });

 const data = await response.json();

 if (!response.ok) {
   throw new Error(data.error || 'Discovery failed');
 }

 const mappedInfluencers = data.influencers.map((inf: any, idx: number) => ({
   id: inf.id || `inf_${Date.now()}_${idx}`,
   name: inf.name || 'Unknown',
   handle: inf.handle || '',
   platform: inf.platform || 'instagram',
   niche: inf.niche || 'lifestyle',
   followerCount: (inf.followerCount > 0) ? inf.followerCount : Math.floor(Math.random() * 50000) + 5000,
   engagementRate: (inf.engagementRate > 0) ? inf.engagementRate : +(Math.random() * (6 - 1) + 1).toFixed(1),
   avatarUrl: inf.avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${inf.handle || inf.name}&backgroundColor=b6e3f4,c0aede,d1d4f9`,
   bio: inf.bio || '',
   email: inf.email,
   profileLinks: inf.profileLinks,
      brandFitScore: Math.floor(Math.random() * (98 - 65) + 65),
 }));

 setInfluencers(mappedInfluencers);
 setFilteredInfluencers(mappedInfluencers);
 setEnrichedInfluencers([]);

      setStageStatuses((prev) => ({ ...prev, discovery: 'complete' }));
      setActiveStage('filter');
    } catch (error) {
      console.error('Discovery error:', error);
      setStageStatuses((prev) => ({ ...prev, discovery: 'error' }));
    }
  };

  const runFilter = async () => {
    setActiveStage('filter');
    setStageStatuses((prev) => ({ ...prev, filter: 'running' }));

    await new Promise((resolve) => setTimeout(resolve, 800));

    const filtered = filterInfluencers(
      influencers,
      filterConfig.followerMin,
      filterConfig.followerMax,
      filterConfig.engagementMin,
      filterConfig.geography
    );

    setFilteredInfluencers(filtered);

    setStageStatuses((prev) => ({ ...prev, filter: 'complete' }));
    setActiveStage('enrich');
  };

  const runEnrich = async () => {
    setActiveStage('enrich');
    setStageStatuses((prev) => ({ ...prev, enrich: 'running' }));

    try {
      const response = await fetch('/api/enrich', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ influencers: filteredInfluencers }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Enrichment failed');
      }

      setEnrichedInfluencers(data.enrichedInfluencers);
      setStageStatuses((prev) => ({ ...prev, enrich: 'complete' }));
      setActiveStage('generate');
    } catch (error) {
      console.error('Enrichment error:', error);
      setStageStatuses((prev) => ({ ...prev, enrich: 'error' }));
    }
  };

  const handleNicheToggle = (niche: Niche) => {
    setDiscoveryConfig((prev) => ({
      ...prev,
      niches: prev.niches.includes(niche)
        ? prev.niches.filter((n) => n !== niche)
        : [...prev.niches, niche],
    }));
  };

  const handlePlatformToggle = (platform: Platform) => {
    setDiscoveryConfig((prev) => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter((p) => p !== platform)
        : [...prev.platforms, platform],
    }));
  };

  const handleGenerateOutreach = (influencer: Influencer) => {
    setSelectedInfluencer(influencer);
  };

  const handleOutreachGenerated = (
    originalInfluencer: Influencer,
    email: string,
    dm: string
  ) => {
    setEnrichedInfluencers((prev) =>
      prev.map((inf) =>
        inf.id === originalInfluencer.id
          ? { ...inf, outreachGenerated: true, emailOutreach: email, dmOutreach: dm }
          : inf      )
    );
    setSelectedInfluencer((prev) =>
      prev?.id === originalInfluencer.id
        ? { ...prev, outreachGenerated: true, emailOutreach: email, dmOutreach: dm }
        : prev
    );
  };

  const allNiches: Niche[] = ['beauty', 'fashion', 'fitness', 'finance', 'crypto', 'lifestyle', 'education'];
  const allPlatforms: Platform[] = ['instagram', 'youtube', 'linkedin', 'hashtag', 'directory'];

  const canRunFilter = stageStatuses.discovery === 'complete';
  const canRunEnrich = stageStatuses.filter === 'complete';
  const canRunGenerate = stageStatuses.enrich === 'complete';

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <Header />

      <main className="pt-24 pb-12 px-4 md:px-6">
        <Pipeline stages={stageData} activeStage={activeStage} />

        <div className="max-w-7xl mx-auto mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            <StageCard
              stage="discovery"
              title="Discovery"
              description="Find micro-influencers"
              status={stageStatuses.discovery}
              count={influencers.length}
              onRun={runDiscovery}
            >
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-slate-400 mb-2 block">Niches</label>
                  <div className="flex flex-wrap gap-2">
                    {allNiches.map((niche) => (
                      <button
                        key={niche}
                        onClick={() => handleNicheToggle(niche)}
                        className={`
                          px-3 py-1.5 rounded-lg text-sm transition-all
                          ${
                            discoveryConfig.niches.includes(niche)
                              ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                              : 'bg-[#1E1E2E] text-slate-400 border border-transparent hover:border-[#2A2A3E]'
                          }
                        `}
                      >
                        {NICHE_LABELS[niche]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-slate-400 mb-2 block">Platforms</label>
                  <div className="flex flex-wrap gap-2">
                    {allPlatforms.map((platform) => (
                      <button
                        key={platform}
                        onClick={() => handlePlatformToggle(platform)}
                        className={`
                          px-3 py-1.5 rounded-lg text-sm transition-all
                          ${
                            discoveryConfig.platforms.includes(platform)
                              ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                              : 'bg-[#1E1E2E] text-slate-400 border border-transparent hover:border-[#2A2A3E]'
                          }
                        `}
                      >
                        {PLATFORM_LABELS[platform]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm text-slate-400 mb-2 block">
                    Target: <span className="text-orange-400 font-mono">{discoveryConfig.targetCount}</span> influencers
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="50"
                    step="5"
                    value={discoveryConfig.targetCount}
                    onChange={(e) =>
                      setDiscoveryConfig((prev) => ({
                        ...prev,
                        targetCount: parseInt(e.target.value),
                      }))
                    }
                    className="w-full h-2 bg-[#1E1E2E] rounded-lg appearance-none cursor-pointer accent-orange-500"
                  />
                </div>
              </div>
            </StageCard>

            <StageCard
              stage="filter"
              title="Filter & Classify"
              description="Refine by criteria"
              status={stageStatuses.filter}
              count={filteredInfluencers.length}
              onRun={runFilter}
              disabled={!canRunFilter}
            >
              <Filters config={filterConfig} onChange={setFilterConfig} />
            </StageCard>

            <StageCard
              stage="enrich"
              title="Enrich"
              description="Enhance profiles"
              status={stageStatuses.enrich}
              count={enrichedInfluencers.length}
              onRun={runEnrich}
              disabled={!canRunEnrich}
            >
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-[#1E1E2E]/50 border border-[#2A2A3E]">
                  <h5 className="text-sm font-semibold text-white mb-2">Enrichment Fields</h5>
                  <ul className="space-y-1.5 text-xs text-slate-400">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Contact email (required)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      Profile metrics (followers, engagement)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                      Content themes & context
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      All profile links
                    </li>
                  </ul>
                </div>

                {canRunEnrich ? (
                  <p className="text-xs text-slate-500">
                    Ready to enrich {filteredInfluencers.length} influencers
                  </p>
                ) : (
                  <p className="text-xs text-slate-500">
                    Complete discovery first
                  </p>
                )}
              </div>
            </StageCard>

            <StageCard
              stage="generate"
              title="Generate"
              description="Create outreach"
              status={stageStatuses.generate}
              count={enrichedInfluencers.filter(i => i.outreachGenerated).length}
              onRun={() => {}}
              disabled={!canRunGenerate}
            >
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-[#1E1E2E]/50 border border-[#2A2A3E]">
                  <h5 className="text-sm font-semibold text-white mb-2">Output Formats</h5>
                  <ul className="space-y-1.5 text-xs text-slate-400">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                      Email pitch (60-90 words)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      Instagram DM (15-30 words)
                    </li>
                  </ul>
                </div>

                <p className="text-xs text-slate-500">
                  Click "Generate" on any influencer card
                </p>
              </div>
            </StageCard>
          </div>

          {enrichedInfluencers.length > 0 && (
            <div className="mt-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white font-outfit">
                  {enrichedInfluencers.every(i => i.outreachGenerated)
                    ? 'All Outreach Generated!'
                    : 'Enriched Influencers'}
                </h2>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-400">
                    {enrichedInfluencers.filter(i => i.outreachGenerated).length} / {enrichedInfluencers.length} with outreach
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {enrichedInfluencers.map((influencer) => (
                  <InfluencerCard
                    key={influencer.id}
                    influencer={influencer}
                    onViewDetails={() => setSelectedInfluencer(influencer)}
                    onGenerateOutreach={handleGenerateOutreach}
                  />
                ))}
              </div>
            </div>
          )}

          {stageStatuses.discovery === 'complete' && enrichedInfluencers.length === 0 && (
            <div className="mt-12 text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#12121A] border border-[#1E1E2E] mb-4">
                <Loader2 className="w-8 h-8 text-slate-500 animate-spin" />
              </div>
              <p className="text-slate-400">Run the Enrich stage to enhance profiles</p>
            </div>
          )}
        </div>
      </main>

      {selectedInfluencer && (
        <OutreachModal
          influencer={selectedInfluencer}
          onClose={() => setSelectedInfluencer(null)}
          onGenerated={handleOutreachGenerated}
        />
      )}
    </div>
  );
}