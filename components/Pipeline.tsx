'use client';

import { Search, Filter, Database, MessageSquare, Check } from 'lucide-react';
import { PipelineStage, StageStatus } from '@/lib/types';

interface Stage {
  id: PipelineStage;
  label: string;
  status: StageStatus;
  count: number;
}

interface PipelineProps {
  stages: Stage[];
  activeStage: PipelineStage;
}

const stageConfig = {
  discovery: { icon: Search, label: 'Discovery', description: 'Find micro-influencers' },
  filter: { icon: Filter, label: 'Filter', description: 'Refine by criteria' },
  enrich: { icon: Database, label: 'Enrich', description: 'Enhance profiles' },
  generate: { icon: MessageSquare, label: 'Generate', description: 'Create outreach' },
};

export default function Pipeline({ stages, activeStage }: PipelineProps) {
  const stageOrder: PipelineStage[] = ['discovery', 'filter', 'enrich', 'generate'];
  const activeIndex = stageOrder.indexOf(activeStage);

  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between max-w-5xl mx-auto">
        {stageOrder.map((stage, index) => {
          const config = stageConfig[stage];
          const StageIcon = config.icon;
          const stageData = stages.find((s) => s.id === stage);
          const isActive = stage === activeStage;
          const isPast = stageData?.status === 'complete';
          const isRunning = stageData?.status === 'running';

          return (
            <div key={stage} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`
                    relative w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300
                    ${
                      isActive || isPast
                        ? 'bg-gradient-to-br from-orange-500 to-orange-600 shadow-[0_0_30px_rgba(249,115,22,0.3)]'
                        : 'bg-[#12121A] border border-[#1E1E2E]'
                    }
                    ${isActive ? 'scale-110 ring-2 ring-orange-400 ring-offset-2 ring-offset-[#0A0A0F]' : ''}
                    ${isRunning ? 'animate-pulse' : ''}
                  `}
                >
                  {isPast ? (
                    <Check className="w-7 h-7 text-white" />
                  ) : (
                    <StageIcon
                      className={`w-7 h-7 ${isActive || isPast ? 'text-white' : 'text-slate-500'}`}
                    />
                  )}
                  {isRunning && (
                    <div className="absolute -bottom-1 w-3 h-3 bg-cyan-400 rounded-full animate-bounce" />
                  )}
                </div>
                <div className="mt-3 text-center">
                  <p
                    className={`text-sm font-semibold font-outfit ${
                      isActive ? 'text-white' : 'text-slate-400'
                    }`}
                  >
                    {config.label}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{config.description}</p>
                  {stageData && stageData.count > 0 && (
                    <p className="text-xs text-orange-400 mt-1 font-mono">
                      {stageData.count} {stage === 'filter' ? 'filtered' : ''}
                    </p>
                  )}
                </div>
              </div>

              {index < stageOrder.length - 1 && (
                <div
                  className={`
                    w-16 md:w-24 h-0.5 mx-2 md:mx-4 transition-all duration-500
                    ${index < activeIndex ? 'bg-gradient-to-r from-orange-500 to-orange-400' : 'bg-[#1E1E2E]'}
                  `}
                >
                  <div
                    className={`
                      h-full transition-all duration-500
                      ${index < activeIndex ? 'w-full bg-orange-400' : 'w-0'}
                    `}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}