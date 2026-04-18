'use client';

import { ReactNode, useState } from 'react';
import { Loader2, Play, CheckCircle2 } from 'lucide-react';
import { PipelineStage, StageStatus } from '@/lib/types';

interface StageCardProps {
  stage: PipelineStage;
  title: string;
  description: string;
  status: StageStatus;
  count: number;
  children: ReactNode;
  onRun: () => void;
  disabled?: boolean;
}

export default function StageCard({
  stage,
  title,
  description,
  status,
  count,
  children,
  onRun,
  disabled = false,
}: StageCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const isRunning = status === 'running';
  const isComplete = status === 'complete';

  return (
    <div
      className={`
        relative rounded-2xl border transition-all duration-300 overflow-hidden
        ${
          isComplete
            ? 'bg-[#12121A] border-orange-500/30 shadow-[0_0_30px_rgba(249,115,22,0.1)]'
            : isHovered && !disabled
            ? 'bg-[#12121A] border-orange-500/20'
            : 'bg-[#12121A] border-[#1E1E2E]'
        }
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-white font-outfit">{title}</h3>
            <p className="text-sm text-slate-400 mt-1">{description}</p>
          </div>
          {count > 0 && (
            <div className="px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20">
              <span className="text-sm font-mono text-orange-400">{count}</span>
            </div>
          )}
        </div>

        <div className="min-h-[120px] mb-4">{children}</div>

        <button
          onClick={onRun}
          disabled={isRunning || disabled}
          className={`
            w-full py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2
            transition-all duration-200
            ${
              disabled
                ? 'bg-[#1E1E2E] text-slate-500 cursor-not-allowed'
                : isComplete
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
                : isRunning
                ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20'
                : 'bg-gradient-to-r from-orange-500 to-orange-600 text-white hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(249,115,22,0.3)]'
            }
          `}
        >
          {isRunning ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing...
            </>
          ) : isComplete ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              Complete
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              Run {title}
            </>
          )}
        </button>
      </div>

      {isComplete && (
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-2 right-[-20px] w-10 h-10 bg-emerald-500 rotate-45" />
        </div>
      )}
    </div>
  );
}