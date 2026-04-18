'use client';

import { Search, Settings, Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0F]/80 backdrop-blur-md border-b border-[#1E1E2E]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center">
            <Search className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white font-outfit">FindMe Bot</h1>
            <p className="text-xs text-slate-400">Automated Micro-Influencer Outreach</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-[#12121A] border border-[#1E1E2E]">
            <Sparkles className="w-4 h-4 text-orange-500" />
            <span className="text-sm text-slate-300">Powered by GROQ</span>
          </div>
          <button className="p-2 rounded-lg hover:bg-[#12121A] transition-colors">
            <Settings className="w-5 h-5 text-slate-400" />
          </button>
        </div>
      </div>
    </header>
  );
}