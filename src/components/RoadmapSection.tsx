import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Headphones, 
  Server, 
  Layers, 
  Sparkles, 
  Activity,
  Maximize2
} from 'lucide-react';

export const RoadmapSection: React.FC = () => {
  const [selectedPhase, setSelectedPhase] = useState<number>(2);

  const phases = [
    {
      phase: 1,
      tag: 'Phase 1 (Completed)',
      status: 'Completed',
      title: 'Web Hub & Cloud Collaboration Suite',
      timing: 'Q1 - Q2 2026',
      description:
        'Launch of the Next.js / Supabase digital platform, Clerk authentication, and Microsoft Loop workspace integration for remote NZ artists.',
      deliverables: [
        'Multi-Agent System Audio Orchestrator (6 Agents)',
        'Clerk Auth & Supabase RLS multi-tenant database',
        'Microsoft Loop real-time collaborative synchronization',
        'EOI intake portal for NZ On Air applicants',
      ],
      icon: Layers,
    },
    {
      phase: 2,
      tag: 'Phase 2 (Q3 2026)',
      status: 'In Progress',
      title: 'Pukekohe Facility Acquisition & Acoustic Design',
      timing: 'Q3 2026',
      description:
        'Securing the physical location in Pukekohe, NZ. Designing modular tracking rooms with custom bass trapping and localized server nodes for low-latency AI stem rendering.',
      deliverables: [
        'Commercial studio lease secured in Pukekohe commercial zone',
        'Modular acoustic tracking rooms (Target RT60 = 0.28s)',
        'Local Edge GPU server cluster for <15ms stem rendering',
        'Acoustic treatment: Custom bass traps and diffusers',
      ],
      icon: MapPin,
    },
    {
      phase: 3,
      tag: 'Phase 3 (Q1 2027)',
      status: 'Upcoming',
      title: 'High-Tech Spatial Audio & Hardware Integration',
      timing: 'Q1 2027',
      description:
        'Installation of 7.1.4 Dolby Atmos mixing arrays, high-performance Google Cloud hybrid clusters, and analog summing mixers.',
      deliverables: [
        'Calibrated 7.1.4 Dolby Atmos height monitoring system',
        'Analog summing & tube outboard chain integration',
        'Google Cloud hybrid VPC low-latency interconnect',
        'Binaural spatial headphone renderer for remote A/B testing',
      ],
      icon: Headphones,
    },
    {
      phase: 4,
      tag: 'Phase 4 (Late 2027)',
      status: 'Upcoming',
      title: 'National Artist Residency Program',
      timing: 'Late 2027',
      description:
        'Welcoming Creative NZ and NZ Music Commission funded artists for residential recording retreats blending physical instruments with generative agentic AI.',
      deliverables: [
        'Annual cohort of 12 residency recipients from across Aotearoa',
        'Dedicated accommodation & studio retreat access in Franklin district',
        'Direct distribution pipeline for NZ On Air broadcast deliverables',
        'Community workshops for youth & indigenous audio engineers',
      ],
      icon: Sparkles,
    },
  ];

  return (
    <section id="tab-roadmap" className="space-y-12 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-[#222] pb-6">
        <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-3.5 py-1 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
          <span className="text-[10px] font-bold tracking-widest uppercase text-blue-400 font-mono">
            Expansion Strategy
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-2">
          Hybrid Studio Roadmap: Web Hub to Pukekohe Facility
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 max-w-2xl">
          Outlining our strategic expansion from our digital web hub into a state-of-the-art physical production studio in Pukekohe, New Zealand.
        </p>
      </div>

      {/* Grid: Timeline (Left) & Detailed Phase Spec (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Timeline (7 cols) */}
        <div className="lg:col-span-7 relative border-l-2 border-white/10 ml-4 sm:ml-6 space-y-10 py-2">
          {phases.map((item, index) => {
            const isSelected = selectedPhase === item.phase;
            const isCompleted = item.status === 'Completed';
            const isInProgress = item.status === 'In Progress';

            return (
              <div
                key={item.phase}
                onClick={() => setSelectedPhase(item.phase)}
                className={`relative pl-7 sm:pl-9 cursor-pointer group transition`}
              >
                {/* Timeline Dot Indicator */}
                <div
                  className={`absolute -left-[17px] top-0 w-8 h-8 rounded-full flex items-center justify-center border-4 border-[#050507] transition shadow-md ${
                    isCompleted
                      ? 'bg-blue-500 text-white'
                      : isInProgress
                      ? 'bg-indigo-500 text-white ring-4 ring-indigo-500/20 animate-pulse'
                      : 'bg-white/10 text-gray-400 group-hover:bg-white/20'
                  }`}
                >
                  <item.icon className="w-3.5 h-3.5" />
                </div>

                <div
                  className={`p-5 rounded-2xl sm:rounded-3xl border transition shadow-lg ${
                    isSelected
                      ? 'bg-[#15151c]/90 border-blue-500 shadow-blue-950/30'
                      : 'bg-[#121218]/80 backdrop-blur-xl border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`text-[11px] font-mono font-bold uppercase ${
                        isCompleted
                          ? 'text-blue-400'
                          : isInProgress
                          ? 'text-indigo-400'
                          : 'text-gray-500'
                      }`}
                    >
                      {item.tag}
                    </span>
                    <span
                      className={`text-[10px] px-2.5 py-0.5 rounded-full font-mono ${
                        isCompleted
                          ? 'bg-blue-500/10 text-blue-300 border border-blue-500/20'
                          : isInProgress
                          ? 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20'
                          : 'bg-white/5 text-gray-400 border border-white/5'
                      }`}
                    >
                      {item.timing}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Phase Deep-Dive Card (5 cols) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          {(() => {
            const activeData = phases.find(p => p.phase === selectedPhase) || phases[1];
            return (
              <div className="bg-[#121218]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-6 space-y-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                      <activeData.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Selected Phase Focus</span>
                      <h4 className="text-sm font-bold text-white">{activeData.title}</h4>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-3 flex items-center space-x-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                    <span>Target Key Deliverables</span>
                  </h5>
                  <ul className="space-y-2.5">
                    {activeData.deliverables.map((del, i) => (
                      <li key={i} className="flex items-start space-x-2 text-xs text-gray-300 bg-[#0A0A0C] p-2.5 rounded-xl border border-white/5">
                        <span className="text-blue-400 font-bold font-mono">0{i + 1}.</span>
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Facility Blueprint Teaser */}
                <div className="p-4 bg-[#0A0A0C] rounded-2xl border border-white/10 text-xs space-y-2">
                  <div className="flex items-center justify-between text-blue-400 font-mono font-semibold">
                    <span className="flex items-center space-x-1.5">
                      <Server className="w-3.5 h-3.5" />
                      <span>Pukekohe Facility Specs</span>
                    </span>
                    <span className="text-[10px] text-gray-500">Franklin, Auckland</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-300 pt-1">
                    <div className="bg-[#121218] p-2.5 rounded-xl border border-white/5">
                      <span className="text-gray-500 block text-[9px] uppercase font-mono">Control Room A</span>
                      <span className="font-bold text-white">7.1.4 Dolby Atmos</span>
                    </div>
                    <div className="bg-[#121218] p-2.5 rounded-xl border border-white/5">
                      <span className="text-gray-500 block text-[9px] uppercase font-mono">Acoustic Decay</span>
                      <span className="font-bold text-emerald-400">RT60 &lt; 0.28s</span>
                    </div>
                    <div className="bg-[#121218] p-2.5 rounded-xl border border-white/5">
                      <span className="text-gray-500 block text-[9px] uppercase font-mono">Local GPU Node</span>
                      <span className="font-bold text-white">Low-Latency Stem Bus</span>
                    </div>
                    <div className="bg-[#121218] p-2.5 rounded-xl border border-white/5">
                      <span className="text-gray-500 block text-[9px] uppercase font-mono">Artist Residency</span>
                      <span className="font-bold text-indigo-400">Franklin Retreat</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </section>
  );
};
