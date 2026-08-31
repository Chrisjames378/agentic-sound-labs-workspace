import React from 'react';
import { TabType } from '../types';
import { Radio, Heart } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: TabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-[#050507]/90 backdrop-blur-xl py-10 border-t border-[#222] text-xs text-gray-500 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 text-center sm:text-left">
            <span className="font-bold text-gray-200 font-mono tracking-wider">AGENTIC SOUND LABS WORKSPACE</span>
            <span className="text-gray-700">•</span>
            <span className="text-gray-400">Pukekohe, New Zealand</span>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-gray-400">
            <button
              onClick={() => {
                setActiveTab('metrics');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-blue-400 transition text-blue-400 font-medium"
            >
              Collaboration Metrics
            </button>
            <button
              onClick={() => {
                setActiveTab('growth');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-blue-400 transition"
            >
              Growth Plan
            </button>
            <button
              onClick={() => {
                setActiveTab('grants');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-blue-400 transition"
            >
              Grant Compliance
            </button>
            <button
              onClick={() => {
                setActiveTab('roadmap');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-blue-400 transition"
            >
              Pukekohe Roadmap
            </button>
            <button
              onClick={() => {
                setActiveTab('eoi');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-blue-400 transition font-medium text-blue-400"
            >
              EOI Portal
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 gap-2">
          <p>© 2026 Agentic Sound Labs Ltd. Built for Aotearoa artists & sound engineers.</p>
          <div className="flex items-center space-x-2 font-mono text-[10px] bg-white/5 px-2.5 py-1 rounded-full border border-white/5 text-gray-400">
            <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
            <span>Pukekohe Cluster: Operational (NZ-NORTH-1)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
