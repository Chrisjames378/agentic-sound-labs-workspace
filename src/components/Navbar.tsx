import React, { useState } from 'react';
import { TabType } from '../types';
import { Menu, X, Activity, Sparkles, AudioWaveform } from 'lucide-react';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  isAudioPlaying: boolean;
  toggleAudio: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isAudioPlaying,
  toggleAudio,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: TabType; label: string }[] = [
    { id: 'hero', label: 'Overview' },
    { id: 'ecosystem', label: 'Ecosystem' },
    { id: 'loop', label: 'Loop Workspace' },
    { id: 'metrics', label: 'Metrics' },
    { id: 'roadmap', label: 'Pukekohe Roadmap' },
    { id: 'growth', label: 'Growth Plan' },
    { id: 'grants', label: 'NZ Funding' },
    { id: 'founder', label: 'Founder & Tech' },
  ];

  const handleNavClick = (tab: TabType) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="border-b border-[#222] bg-[#0A0A0E]/80 backdrop-blur-xl sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('hero')}
          className="flex items-center space-x-3 cursor-pointer text-left group focus:outline-none"
        >
          <div className="w-8 h-8 rounded bg-[#3B82F6] flex items-center justify-center font-black text-black text-xs shadow-lg shadow-blue-500/20">
            ASL
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-base sm:text-lg font-black tracking-[0.15em] text-white">
                AGENTIC SOUND LABS
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30 font-bold uppercase tracking-wider hidden sm:inline-block">
                Workspace
              </span>
            </div>
            <div className="flex items-center space-x-1.5 text-[9px] text-blue-400 font-mono tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></span>
              <span>Pukekohe Studio & AI Hub</span>
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center space-x-4 xl:space-x-6 text-[10px] xl:text-[11px] font-bold uppercase tracking-wider text-gray-400">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#3B82F6]'
                    : 'hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-3">
          {/* Status badge in theme */}
          <div className="hidden md:flex items-center space-x-1.5 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-full text-[10px] font-mono text-gray-400">
            <span>SYS_STATUS:</span>
            <span className="text-emerald-400 font-bold">OPERATIONAL</span>
          </div>

          {/* Live Audio Synth Generator Button */}
          <button
            onClick={toggleAudio}
            title="Preview Agentic Web Audio Synthesis"
            className={`hidden sm:flex items-center space-x-2 text-[10px] font-mono px-3 py-1.5 rounded-full border transition ${
              isAudioPlaying
                ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300 animate-pulse'
                : 'bg-white/5 border-white/10 text-gray-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>{isAudioPlaying ? 'Engine: Live' : 'Test Audio'}</span>
          </button>

          {/* EOI Portal Button */}
          <button
            onClick={() => handleNavClick('eoi')}
            className="flex items-center space-x-1.5 text-xs bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-xl transition shadow-lg shadow-blue-900/40 active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>EOI Portal</span>
          </button>

          {/* Mobile menu hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-400 hover:text-white focus:outline-none rounded-lg hover:bg-white/5"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-[#222] bg-[#0A0A0E]/95 backdrop-blur-xl px-4 pt-3 pb-5 space-y-2 shadow-2xl">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-2.5 rounded-lg font-bold uppercase tracking-wider text-xs transition ${
                  isActive
                    ? 'text-blue-400 bg-blue-500/10 border-l-2 border-blue-400'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => handleNavClick('eoi')}
            className="block w-full text-left px-3 py-2.5 rounded-lg font-bold text-xs text-blue-400 bg-blue-600/20 border border-blue-500/30 mt-2"
          >
            Expression of Interest (EOI) Intake
          </button>
          <div className="pt-2">
            <button
              onClick={toggleAudio}
              className="w-full flex items-center justify-center space-x-2 text-xs py-2 bg-white/5 border border-white/10 rounded-lg text-gray-300 font-mono"
            >
              <Activity className="w-3.5 h-3.5 text-blue-400" />
              <span>{isAudioPlaying ? 'Stop Audio Engine' : 'Preview Agentic Audio Engine'}</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
