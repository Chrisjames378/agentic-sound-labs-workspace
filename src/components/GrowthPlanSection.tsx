import React, { useState, useEffect } from 'react';
import { 
  Cpu, 
  ShieldCheck, 
  Home, 
  Users, 
  CheckSquare, 
  Square, 
  Sparkles,
  RefreshCw,
  Trophy
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ChecklistItem {
  id: string;
  pillar: 1 | 2 | 3 | 4;
  title: string;
  detail: string;
  completed: boolean;
}

export const GrowthPlanSection: React.FC = () => {
  const defaultItems: ChecklistItem[] = [
    // Pillar 1: Technical & Architecture
    {
      id: 'tech-1',
      pillar: 1,
      title: 'Webflow / Next.js Production Deployment',
      detail: 'Finalize repository setup using Next.js 15 App Router and deploy via Vercel with custom domain mapping (agentsound.co.nz).',
      completed: true,
    },
    {
      id: 'tech-2',
      pillar: 1,
      title: 'Clerk & Supabase Integration',
      detail: 'Implement Clerk middleware for authentication; provision Supabase PostgreSQL with Row Level Security (RLS) policies for user assets.',
      completed: true,
    },
    {
      id: 'tech-3',
      pillar: 1,
      title: 'Audio Processing Pipeline',
      detail: 'Set up containerized microservices on Google Cloud Run for automated stem separation, LUFS metering, and multi-agent MIDI reinforcement.',
      completed: false,
    },

    // Pillar 2: Legal, Funding & Compliance
    {
      id: 'legal-1',
      pillar: 2,
      title: 'Creative NZ & NZ Music Commission Dossier',
      detail: 'Compile formal physical/digital bound dossier containing ethical AI dataset statements, artist consent agreements, and cultural safety protocols.',
      completed: true,
    },
    {
      id: 'legal-2',
      pillar: 2,
      title: 'NZ On Air Grant Submissions',
      detail: 'Prepare formal application packages utilizing EOI intake logs and milestone tracking templates for funding rounds.',
      completed: false,
    },
    {
      id: 'legal-3',
      pillar: 2,
      title: 'Intellectual Property (IP) Agreements',
      detail: 'Draft clear terms of service ensuring user stems remain 100% artist-owned and never used for public foundation model training without opt-in contracts.',
      completed: true,
    },

    // Pillar 3: Physical Pukekohe Studio Infrastructure
    {
      id: 'phys-1',
      pillar: 3,
      title: 'Site Selection & Lease Negotiation',
      detail: 'Finalize commercial lease options in Pukekohe for modular acoustic tracking rooms and control booths.',
      completed: false,
    },
    {
      id: 'phys-2',
      pillar: 3,
      title: 'Acoustic Treatment & Monitoring',
      detail: 'Partner with local acoustic engineers to install custom bass traps, diffusers, and a 7.1.4 Dolby Atmos monitoring array.',
      completed: false,
    },
    {
      id: 'phys-3',
      pillar: 3,
      title: 'Hardware Procurement',
      detail: 'Source high-performance local server nodes for low-latency on-premise AI rendering alongside analog summing mixers and premium microphones.',
      completed: false,
    },

    // Pillar 4: Community & Artist Residency Launch
    {
      id: 'comm-1',
      pillar: 4,
      title: 'Beta Cohort Selection',
      detail: 'Review initial EOI submissions to select the first 5 independent New Zealand artists and labels for our closed beta release.',
      completed: false,
    },
    {
      id: 'comm-2',
      pillar: 4,
      title: 'Microsoft Loop Workspace Templates',
      detail: 'Publish standardized collaborative session note templates and tracking card boards directly into partner artist workspaces.',
      completed: true,
    },
  ];

  const [items, setItems] = useState<ChecklistItem[]>(() => {
    try {
      const saved = localStorage.getItem('asl_growth_checklist');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return defaultItems;
  });

  useEffect(() => {
    try {
      localStorage.setItem('asl_growth_checklist', JSON.stringify(items));
    } catch {
      // ignore
    }
  }, [items]);

  const toggleItem = (id: string) => {
    setItems(prev => {
      const next = prev.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      );
      const totalCompleted = next.filter(i => i.completed).length;
      if (totalCompleted === next.length) {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
      }
      return next;
    });
  };

  const resetChecklist = () => {
    setItems(defaultItems);
  };

  const completedCount = items.filter(i => i.completed).length;
  const progressPercent = Math.round((completedCount / items.length) * 100);

  const getPillarItems = (pillar: 1 | 2 | 3 | 4) => items.filter(i => i.pillar === pillar);

  return (
    <section id="tab-growth" className="space-y-10 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-[#222] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-3.5 py-1 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
            <span className="text-[10px] font-bold tracking-widest uppercase text-blue-400 font-mono">
              Strategic Execution Plan
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-2">
            Agentic Sound Labs: Strategic Growth & Execution Roadmap
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 max-w-3xl">
            Comprehensive checklist and execution phases covering technical architecture, 2026 legal compliance standards, physical Pukekohe infrastructure, and artist residency rollouts.
          </p>
        </div>

        {/* Global Progress Gauge */}
        <div className="bg-[#121218]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 min-w-[240px] flex items-center justify-between space-x-4 shadow-xl">
          <div>
            <span className="text-[10px] uppercase font-mono text-gray-500 block tracking-wider">Overall Execution</span>
            <span className="text-xl font-black text-white">{completedCount} / {items.length} Tasks</span>
            <span className="text-xs text-blue-400 font-mono block font-semibold">{progressPercent}% Completed</span>
          </div>
          <button
            onClick={resetChecklist}
            title="Reset to default checklist"
            className="p-2 text-gray-400 hover:text-white rounded-xl hover:bg-white/5 border border-white/5 transition"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[#0A0A0C] rounded-full h-2 overflow-hidden border border-white/10">
        <div
          className="bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-400 h-full transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        ></div>
      </div>

      {/* 4 Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Pillar 1: Technical */}
        <div className="bg-[#121218]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-6 space-y-4 hover:border-blue-500/40 transition shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center space-x-3 text-blue-400">
              <Cpu className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">1. Technical & Architecture Implementation</h3>
            </div>
            <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20">
              {getPillarItems(1).filter(i => i.completed).length}/{getPillarItems(1).length}
            </span>
          </div>
          <ul className="space-y-3.5 text-xs text-gray-300">
            {getPillarItems(1).map(item => (
              <li
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className="flex items-start space-x-3 cursor-pointer group p-2.5 rounded-xl hover:bg-[#0A0A0C] border border-transparent hover:border-white/5 transition"
              >
                <button className="mt-0.5 text-blue-400 flex-shrink-0">
                  {item.completed ? (
                    <CheckSquare className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Square className="w-4 h-4 text-gray-600 group-hover:text-gray-400" />
                  )}
                </button>
                <span className={item.completed ? 'line-through text-gray-500' : ''}>
                  <strong className="text-white block mb-0.5">{item.title}</strong>
                  <span className="text-gray-400 leading-relaxed">{item.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pillar 2: Legal, Funding & Compliance */}
        <div className="bg-[#121218]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-6 space-y-4 hover:border-emerald-500/40 transition shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center space-x-3 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">2. Legal, Funding & Compliance (2026 Standards)</h3>
            </div>
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              {getPillarItems(2).filter(i => i.completed).length}/{getPillarItems(2).length}
            </span>
          </div>
          <ul className="space-y-3.5 text-xs text-gray-300">
            {getPillarItems(2).map(item => (
              <li
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className="flex items-start space-x-3 cursor-pointer group p-2.5 rounded-xl hover:bg-[#0A0A0C] border border-transparent hover:border-white/5 transition"
              >
                <button className="mt-0.5 text-emerald-400 flex-shrink-0">
                  {item.completed ? (
                    <CheckSquare className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Square className="w-4 h-4 text-gray-600 group-hover:text-gray-400" />
                  )}
                </button>
                <span className={item.completed ? 'line-through text-gray-500' : ''}>
                  <strong className="text-white block mb-0.5">{item.title}</strong>
                  <span className="text-gray-400 leading-relaxed">{item.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pillar 3: Physical Pukekohe Studio Infrastructure */}
        <div className="bg-[#121218]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-6 space-y-4 hover:border-purple-500/40 transition shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center space-x-3 text-purple-400">
              <Home className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">3. Physical Pukekohe Studio Infrastructure</h3>
            </div>
            <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
              {getPillarItems(3).filter(i => i.completed).length}/{getPillarItems(3).length}
            </span>
          </div>
          <ul className="space-y-3.5 text-xs text-gray-300">
            {getPillarItems(3).map(item => (
              <li
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className="flex items-start space-x-3 cursor-pointer group p-2.5 rounded-xl hover:bg-[#0A0A0C] border border-transparent hover:border-white/5 transition"
              >
                <button className="mt-0.5 text-purple-400 flex-shrink-0">
                  {item.completed ? (
                    <CheckSquare className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Square className="w-4 h-4 text-gray-600 group-hover:text-gray-400" />
                  )}
                </button>
                <span className={item.completed ? 'line-through text-gray-500' : ''}>
                  <strong className="text-white block mb-0.5">{item.title}</strong>
                  <span className="text-gray-400 leading-relaxed">{item.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Pillar 4: Community & Artist Residency Launch */}
        <div className="bg-[#121218]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-6 space-y-4 hover:border-amber-500/40 transition shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center space-x-3 text-amber-400">
              <Users className="w-5 h-5" />
              <h3 className="text-base font-bold text-white">4. Community & Artist Residency Launch</h3>
            </div>
            <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
              {getPillarItems(4).filter(i => i.completed).length}/{getPillarItems(4).length}
            </span>
          </div>
          <ul className="space-y-3.5 text-xs text-gray-300">
            {getPillarItems(4).map(item => (
              <li
                key={item.id}
                onClick={() => toggleItem(item.id)}
                className="flex items-start space-x-3 cursor-pointer group p-2.5 rounded-xl hover:bg-[#0A0A0C] border border-transparent hover:border-white/5 transition"
              >
                <button className="mt-0.5 text-amber-400 flex-shrink-0">
                  {item.completed ? (
                    <CheckSquare className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Square className="w-4 h-4 text-gray-600 group-hover:text-gray-400" />
                  )}
                </button>
                <span className={item.completed ? 'line-through text-gray-500' : ''}>
                  <strong className="text-white block mb-0.5">{item.title}</strong>
                  <span className="text-gray-400 leading-relaxed">{item.detail}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
