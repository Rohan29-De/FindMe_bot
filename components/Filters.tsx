'use client';

import { FilterConfig, Geography, GEOGRAPHY_LABELS } from '@/lib/types';

interface FiltersProps {
  config: FilterConfig;
  onChange: (config: FilterConfig) => void;
}

export default function Filters({ config, onChange }: FiltersProps) {
  const handleFollowerChange = (type: 'min' | 'max', value: number) => {
    onChange({
      ...config,
      followerMin: type === 'min' ? value : config.followerMin,
      followerMax: type === 'max' ? value : config.followerMax,
    });
  };

  const handleEngagementChange = (value: number) => {
    onChange({ ...config, engagementMin: value });
  };

  const handleGeographyChange = (value: Geography) => {
    onChange({ ...config, geography: value });
  };

  const handleBrandFitToggle = (criteria: string) => {
    const current = config.brandFitCriteria;
    const updated = current.includes(criteria)
      ? current.filter((c) => c !== criteria)
      : [...current, criteria];
    onChange({ ...config, brandFitCriteria: updated });
  };

  const brandFitOptions = [
    'Content Quality',
    'Consistency',
    'Authenticity',
    'Audience Match',
  ];

  return (
    <div className="space-y-5">
      <div>
        <label className="text-sm text-slate-400 mb-2 block">Follower Count</label>
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Min</span>
              <span className="font-mono text-orange-400">{(config.followerMin / 1000).toFixed(0)}K</span>
            </div>
            <input
              type="range"
              min="5000"
              max="100000"
              step="5000"
              value={config.followerMin}
              onChange={(e) => handleFollowerChange('min', parseInt(e.target.value))}
              className="w-full h-2 bg-[#1E1E2E] rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
          </div>
          <span className="text-slate-600">-</span>
          <div className="flex-1">
            <div className="flex justify-between text-xs text-slate-500 mb-1">
              <span>Max</span>
              <span className="font-mono text-orange-400">
                {config.followerMax >= 100000 ? '100K+' : `${(config.followerMax / 1000).toFixed(0)}K`}
              </span>
            </div>
            <input
              type="range"
              min="5000"
              max="100000"
              step="5000"
              value={config.followerMax}
              onChange={(e) => handleFollowerChange('max', parseInt(e.target.value))}
              className="w-full h-2 bg-[#1E1E2E] rounded-lg appearance-none cursor-pointer accent-orange-500"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="text-sm text-slate-400 mb-2 block">
          Min. Engagement Rate: <span className="text-orange-400 font-mono">{config.engagementMin}%</span>
        </label>
        <input
          type="range"
          min="0"
          max="10"
          step="0.5"
          value={config.engagementMin}
          onChange={(e) => handleEngagementChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-[#1E1E2E] rounded-lg appearance-none cursor-pointer accent-cyan-400"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>0%</span>
          <span>10%</span>
        </div>
      </div>

      <div>
        <label className="text-sm text-slate-400 mb-2 block">Geography</label>
        <select
          value={config.geography}
          onChange={(e) => handleGeographyChange(e.target.value as Geography)}
          className="w-full px-4 py-2.5 rounded-xl bg-[#1E1E2E] border border-[#2A2A3E] text-white focus:outline-none focus:border-orange-500/50 transition-colors"
        >
          {Object.entries(GEOGRAPHY_LABELS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-sm text-slate-400 mb-2 block">Brand Fit Criteria</label>
        <div className="grid grid-cols-2 gap-2">
          {brandFitOptions.map((option) => (
            <button
              key={option}
              onClick={() => handleBrandFitToggle(option)}
              className={`
                px-3 py-2 rounded-lg text-sm text-left transition-all
                ${
                  config.brandFitCriteria.includes(option)
                    ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                    : 'bg-[#1E1E2E] text-slate-400 border border-transparent hover:border-[#2A2A3E]'
                }
              `}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}