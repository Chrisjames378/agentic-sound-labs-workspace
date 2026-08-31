import React from 'react';
import { TabType } from '../types';
import { Sparkles, ArrowRight, Layers, Volume2, ShieldCheck, MapPin, Cpu, Radio, Activity } from 'lucide-react';
import { AudioFrequencyVisualizer } from './AudioFrequencyVisualizer';

interface HeroSectionProps {
  setActiveTab: (tab: TabType) => void;
  isAudioPlaying: boolean;
  toggleAudio: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  setActiveTab,
  isAudioPlaying,
  toggleAudio,
}) => {
  return (
    <section id="tab-hero" className="space-y-16 animate-fadeIn">
      {/* Immersive Main Hero Split Layout */}
      <div className="relative py-6 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column (5 cols on wide, full on mobile) */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6 text-left">
            {/* System Audio Active Badge */}
            <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-3.5 py-1.5 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
              <span className="text-[10px] font-bold tracking-widest uppercase text-blue-400 font-mono">
                System Audio V2.0 // Active
              </span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-white">
              The New Standard in{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-white">
                Autonomous
              </span>{' '}
              Production
            </h1>

            {/* Subtitle */}
            <p className="text-gray-400 text-base leading-relaxed">
              Moving beyond passive linear recording. Agentic Sound Labs pioneers a multi-agent framework inside your DAW—transforming static stems into dynamic assets via Pukekohe hardware clusters.
            </p>

            {/* Grid Metric Cards */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div 
                onClick={() => setActiveTab('roadmap')}
                className="glass-card-interactive rounded-xl p-4 cursor-pointer group"
              >
                <div className="text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-bold font-mono group-hover:text-blue-400 transition">
                  Target Facility
                </div>
                <div className="text-lg font-bold text-white">Pukekohe, NZ</div>
              </div>
              <div 
                onClick={() => setActiveTab('metrics')}
                className="glass-card-interactive rounded-xl p-4 cursor-pointer group hover:border-blue-500/40"
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-gray-500 mb-1 font-bold font-mono group-hover:text-blue-400 transition">
                  <span>Live Telemetry</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                </div>
                <div className="text-lg font-bold text-white group-hover:text-blue-300 transition">Live Metrics →</div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={() => setActiveTab('loop')}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 sm:py-4 px-6 sm:px-8 rounded-xl shadow-lg shadow-blue-900/40 text-sm transition-all flex items-center space-x-2"
              >
                <span>Initialize Workspace</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveTab('roadmap')}
                className="glass-pill hover:bg-white/10 text-white font-bold py-3.5 sm:py-4 px-6 sm:px-8 rounded-xl text-sm transition-all"
              >
                View Roadmap
              </button>
            </div>
          </div>

          {/* Right Column: MAS Orchestration Matrix Glass Box (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="glass-card rounded-3xl p-6 sm:p-8 relative">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-[0.3em] text-blue-400 font-mono">
                  MAS Orchestration Matrix
                </h2>
                <div className="flex space-x-1.5">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <div className="w-2 h-2 rounded-full bg-blue-500/30"></div>
                  <div className="w-2 h-2 rounded-full bg-blue-500/30"></div>
                </div>
              </div>

              {/* 2x2 Matrix Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  onClick={() => setActiveTab('ecosystem')}
                  className="glass-card-interactive p-5 rounded-2xl flex flex-col space-y-2 group cursor-pointer border-blue-500/30 hover:border-blue-400"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-blue-400 font-bold">01_ORCHESTRATOR</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  </div>
                  <div className="text-[11px] text-gray-400 leading-snug">
                    Routes real-time logic and dynamic role allocation across sub-agents without context loss.
                  </div>
                </div>

                <div
                  onClick={() => setActiveTab('ecosystem')}
                  className="glass-card-interactive p-5 rounded-2xl flex flex-col space-y-2 group cursor-pointer hover:border-blue-500/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-300 font-bold group-hover:text-blue-300">
                      02_HARMONIC_STRAT
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  </div>
                  <div className="text-[11px] text-gray-500 leading-snug group-hover:text-gray-400 transition">
                    Enforces musical scales and maps narrative movement in the composition arrangement.
                  </div>
                </div>

                <div
                  onClick={() => setActiveTab('ecosystem')}
                  className="glass-card-interactive p-5 rounded-2xl flex flex-col space-y-2 group cursor-pointer hover:border-blue-500/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-300 font-bold group-hover:text-blue-300">
                      03_MIDI_REINFORCEMENT
                    </span>
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                  </div>
                  <div className="text-[11px] text-gray-500 leading-snug group-hover:text-gray-400 transition">
                    RL-driven note creation optimized for complex multi-hand polyphonic arrangements.
                  </div>
                </div>

                <div
                  onClick={() => setActiveTab('ecosystem')}
                  className="glass-card-interactive p-5 rounded-2xl flex flex-col space-y-2 group cursor-pointer hover:border-blue-500/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-gray-300 font-bold group-hover:text-blue-300">
                      04_SOUND_DESIGN
                    </span>
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  </div>
                  <div className="text-[11px] text-gray-500 leading-snug group-hover:text-gray-400 transition">
                    Translates natural language to synth parameters, wavetables, and effect processors.
                  </div>
                </div>
              </div>

              {/* Active Loop Session Bar in Matrix */}
              <div
                onClick={() => setActiveTab('loop')}
                className="mt-6 p-4 glass-card-interactive rounded-xl flex items-center justify-between cursor-pointer border-blue-500/20 hover:border-blue-500/40"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                    <div className="w-5 h-[2px] bg-blue-400 rounded-full animate-pulse"></div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-blue-400 font-mono tracking-wider">
                      Active Loop Session
                    </div>
                    <div className="text-xs font-bold text-white">Pukekohe_Stem_Sync_v04.loop</div>
                  </div>
                </div>
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-gray-700 border-2 border-[#121218] text-[8px] font-bold flex items-center justify-center text-white">
                    LE
                  </div>
                  <div className="w-6 h-6 rounded-full bg-blue-600 border-2 border-[#121218] text-[8px] font-bold flex items-center justify-center text-white">
                    PR
                  </div>
                  <div className="w-6 h-6 rounded-full bg-indigo-600 border-2 border-[#121218] text-[8px] font-bold flex items-center justify-center text-white">
                    AI
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Quick Exploration Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: 6-Agent Ecosystem */}
        <div
          onClick={() => setActiveTab('ecosystem')}
          className="glass-card-interactive hover:border-blue-500/50 rounded-2xl sm:rounded-3xl p-6 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
            <Radio className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition">
              The 6 Specialized Agents
            </h3>
            <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-blue-400 group-hover:translate-x-1 transition transform" />
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            From the Orchestrator to the Harmonic Strategist and Sound Designer, discover our autonomous role allocation pipeline.
          </p>
        </div>

        {/* Card 2: Microsoft Loop Integration */}
        <div
          onClick={() => setActiveTab('loop')}
          className="glass-card-interactive hover:border-indigo-500/50 rounded-2xl sm:rounded-3xl p-6 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 font-bold mb-4 group-hover:bg-indigo-600 group-hover:text-white transition">
            <Layers className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition">
              Live Loop Workspace Sync
            </h3>
            <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-indigo-400 group-hover:translate-x-1 transition transform" />
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Co-author session notes, monitor live stem split logs, and manage sync tracking cards with remote studio collaborators.
          </p>
        </div>

        {/* Card 3: Pukekohe Studio & NZ Grants */}
        <div
          onClick={() => setActiveTab('grants')}
          className="glass-card-interactive hover:border-emerald-500/50 rounded-2xl sm:rounded-3xl p-6 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold mb-4 group-hover:bg-emerald-600 group-hover:text-white transition">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-base font-bold text-white group-hover:text-emerald-400 transition">
              NZ Grants & Ethical AI
            </h3>
            <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-emerald-400 group-hover:translate-x-1 transition transform" />
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            Built in compliance with Creative NZ, NZ Music Commission, NZ On Air funding, and Privacy Act 2020 ethical guidelines.
          </p>
        </div>
      </div>

      {/* Interactive Sound Engine Banner */}
      <div className="glass-card border-blue-500/30 rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3 text-center md:text-left flex-1 min-w-0">
          <div className="inline-flex items-center space-x-2 text-xs font-mono text-blue-400">
            <Volume2 className="w-4 h-4" />
            <span>Interactive Web Audio DSP Simulation</span>
          </div>
          <h4 className="text-xl font-bold text-white">Experience Active Agentic Audio Synthesis</h4>
          <p className="text-xs text-gray-400 max-w-xl">
            Trigger a real-time browser synthesis loop simulating how our 6 agents generate sub bass, modal arpeggiations, and 7.1.4 spatial pan curves.
          </p>

          {/* Embedded Frequency Visualizer */}
          <div className="pt-2 max-w-md">
            <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 mb-1.5">
              <span className="flex items-center space-x-1">
                <Activity className="w-3 h-3 text-cyan-400" />
                <span>Live FFT Spectrum Visualizer</span>
              </span>
              <span className="text-blue-400">{isAudioPlaying ? '60 FPS Active' : 'Standby Mode'}</span>
            </div>
            <AudioFrequencyVisualizer
              isAudioPlaying={isAudioPlaying}
              barCount={32}
              height={40}
              showLabels={true}
              showPeaks={true}
              colorTheme="cyan-blue"
            />
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-3 flex-shrink-0">
          <button
            onClick={toggleAudio}
            className={`px-6 py-3.5 rounded-xl font-bold text-xs transition flex items-center space-x-2 shadow-lg shadow-blue-900/40 ${
              isAudioPlaying
                ? 'bg-emerald-500 text-black hover:bg-emerald-400 animate-pulse'
                : 'bg-blue-600 hover:bg-blue-500 text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{isAudioPlaying ? 'Stop Audio Simulation' : 'Start Live Agent Audio'}</span>
          </button>
          <span className="text-[10px] font-mono text-gray-500">
            {isAudioPlaying ? 'Synthesizer Active (Click to Mute)' : 'Click to initialize browser Web Audio'}
          </span>
        </div>
      </div>
    </section>
  );
};

