import React from 'react';
import { 
  Layers, 
  Cloud, 
  Database, 
  Lock, 
  Cpu, 
  Radio, 
  Server, 
  Workflow, 
  Sparkles,
  Zap
} from 'lucide-react';

export const FounderSection: React.FC = () => {
  return (
    <section id="tab-founder" className="space-y-12 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-[#222] pb-6">
        <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-3.5 py-1 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
          <span className="text-[10px] font-bold tracking-widest uppercase text-blue-400 font-mono">
            Leadership & Architecture
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-2">
          Founder Profile & Recommended Tech Stack
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 max-w-2xl">
          Technical background and robust cloud infrastructure backing Agentic Sound Labs in Pukekohe, New Zealand.
        </p>
      </div>

      {/* Grid: Founder Profile (Left) & Recommended Tech Stack (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Founder Card */}
        <div className="bg-[#121218]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-2xl">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center text-xl font-black text-white shadow-lg shadow-blue-900/40">
                AS
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Founder & Lead Engineer</h3>
                <span className="text-xs text-blue-400 font-mono flex items-center space-x-1.5">
                  <Cloud className="w-3.5 h-3.5" />
                  <span>Google Cloud & Agentic AI Systems</span>
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Extensive technical background architecting distributed systems on <strong className="text-white font-semibold">Google Cloud</strong>, developing advanced <strong className="text-white font-semibold">reinforcement learning</strong> audio pipelines, and deploying <strong className="text-white font-semibold">agentic engineering</strong> frameworks for autonomous workflow optimization. Dedicated to empowering Aotearoa's creative sector through world-class digital and physical infrastructure.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
            <span className="px-3 py-1.5 rounded-xl bg-[#0A0A0C] border border-white/10 text-[11px] text-gray-300 font-mono flex items-center space-x-1.5">
              <Cloud className="w-3 h-3 text-blue-400" />
              <span>Google Cloud</span>
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-[#0A0A0C] border border-white/10 text-[11px] text-gray-300 font-mono flex items-center space-x-1.5">
              <Zap className="w-3 h-3 text-indigo-400" />
              <span>Reinforcement Learning</span>
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-[#0A0A0C] border border-white/10 text-[11px] text-gray-300 font-mono flex items-center space-x-1.5">
              <Cpu className="w-3 h-3 text-purple-400" />
              <span>Agentic Engineering</span>
            </span>
          </div>
        </div>

        {/* Recommended Tech Stack */}
        <div className="bg-[#121218]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-8 space-y-6 shadow-2xl">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <Layers className="w-5 h-5 text-blue-400" />
            <span>Recommended Tech Stack</span>
          </h3>

          <div className="space-y-3">
            {/* Frontend */}
            <div className="p-3.5 bg-[#0A0A0C] rounded-xl border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-blue-400 font-mono uppercase block">Frontend Framework</span>
                <h4 className="font-bold text-white text-xs sm:text-sm">Next.js / Tailwind CSS</h4>
              </div>
              <span className="text-[11px] text-gray-400 font-medium">Rapid dark-mode UI deployment</span>
            </div>

            {/* Auth */}
            <div className="p-3.5 bg-[#0A0A0C] rounded-xl border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-indigo-400 font-mono uppercase block">Authentication</span>
                <h4 className="font-bold text-white text-xs sm:text-sm">Clerk</h4>
              </div>
              <span className="text-[11px] text-gray-400 font-medium">Secure user profiles & track saving</span>
            </div>

            {/* Database */}
            <div className="p-3.5 bg-[#0A0A0C] rounded-xl border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-purple-400 font-mono uppercase block">Backend Database</span>
                <h4 className="font-bold text-white text-xs sm:text-sm">Supabase (PostgreSQL + RLS)</h4>
              </div>
              <span className="text-[11px] text-gray-400 font-medium">User data & asset storage efficiency</span>
            </div>

            {/* Cloud Microservices */}
            <div className="p-3.5 bg-[#0A0A0C] rounded-xl border border-white/5 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-emerald-400 font-mono uppercase block">Compute Microservices</span>
                <h4 className="font-bold text-white text-xs sm:text-sm">Google Cloud Run & Tasks</h4>
              </div>
              <span className="text-[11px] text-gray-400 font-medium">Containerized stem rendering</span>
            </div>
          </div>
        </div>
      </div>

      {/* System Topology Diagram */}
      <div className="bg-[#121218]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-4 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h4 className="text-sm font-bold text-white flex items-center space-x-2">
            <Workflow className="w-4 h-4 text-blue-400" />
            <span>Hybrid Digital & Physical Pukekohe Architecture</span>
          </h4>
          <span className="text-[10px] font-mono text-gray-500">Zero-Egress Security Model</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-2">
          <div className="p-4 bg-[#0A0A0C] rounded-xl border border-white/5 text-center space-y-1">
            <div className="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-400 mx-auto flex items-center justify-center font-bold text-xs">
              01
            </div>
            <h5 className="font-bold text-white text-xs">Artist DAW / Browser</h5>
            <p className="text-[10px] text-gray-500">Next.js Web Hub & Microsoft Loop UI</p>
          </div>

          <div className="p-4 bg-[#0A0A0C] rounded-xl border border-white/5 text-center space-y-1">
            <div className="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-400 mx-auto flex items-center justify-center font-bold text-xs">
              02
            </div>
            <h5 className="font-bold text-white text-xs">System Audio (MAS)</h5>
            <p className="text-[10px] text-gray-500">6 Autonomous Orchestrated AI Agents</p>
          </div>

          <div className="p-4 bg-[#0A0A0C] rounded-xl border border-white/5 text-center space-y-1">
            <div className="w-7 h-7 rounded-lg bg-purple-500/10 text-purple-400 mx-auto flex items-center justify-center font-bold text-xs">
              03
            </div>
            <h5 className="font-bold text-white text-xs">Pukekohe Edge Node</h5>
            <p className="text-[10px] text-gray-500">Local Low-Latency GPU Stem Processing</p>
          </div>

          <div className="p-4 bg-[#0A0A0C] rounded-xl border border-white/5 text-center space-y-1">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 mx-auto flex items-center justify-center font-bold text-xs">
              04
            </div>
            <h5 className="font-bold text-white text-xs">Dolby Atmos Control A</h5>
            <p className="text-[10px] text-gray-500">Physical 7.1.4 Summing & Master Export</p>
          </div>
        </div>
      </div>
    </section>
  );
};
