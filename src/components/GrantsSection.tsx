import React, { useState } from 'react';
import { EOIFormData } from '../types';
import { 
  ShieldCheck, 
  CheckCircle, 
  Send, 
  FileCheck, 
  Sparkles, 
  AlertCircle, 
  Lock, 
  HelpCircle,
  Building,
  Check,
  History
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface GrantsSectionProps {
  initialEoiOpen?: boolean;
}

export const GrantsSection: React.FC<GrantsSectionProps> = () => {
  const [formData, setFormData] = useState<EOIFormData>({
    artistEntity: '',
    contactEmail: '',
    fundingTarget: 'NZ On Air — New Music Project',
    projectScope: '',
    audioStemsCount: '8-16 Stems',
    targetTimeline: 'Q3 2026',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submissionsHistory, setSubmissionsHistory] = useState<EOIFormData[]>(() => {
    try {
      const saved = localStorage.getItem('asl_eoi_history');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  // Interactive Grant Readiness Scorecard
  const [auditChecks, setAuditChecks] = useState([
    { id: '1', label: '100% Artist Copyright Retention Guaranteed (No Model Scrape)', checked: true, weight: 25 },
    { id: '2', label: 'Creative NZ / NZ On Air Milestone Milestones Logged', checked: true, weight: 25 },
    { id: '3', label: 'Aotearoa Privacy Act 2020 Compliant Storage (Supabase RLS)', checked: true, weight: 25 },
    { id: '4', label: 'Māori Cultural Intellectual Property Protocol Adherence', checked: true, weight: 25 },
  ]);

  const auditScore = auditChecks
    .filter(c => c.checked)
    .reduce((acc, curr) => acc + curr.weight, 0);

  const toggleAuditCheck = (id: string) => {
    setAuditChecks(prev =>
      prev.map(c => (c.id === id ? { ...c, checked: !c.checked } : c))
    );
  };

  const handleEOISubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.artistEntity || !formData.contactEmail || !formData.projectScope) {
      return;
    }

    const newSubmission: EOIFormData = {
      ...formData,
      id: `eoi-${Date.now()}`,
      submittedAt: new Date().toLocaleDateString('en-NZ', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updatedHistory = [newSubmission, ...submissionsHistory];
    setSubmissionsHistory(updatedHistory);
    try {
      localStorage.setItem('asl_eoi_history', JSON.stringify(updatedHistory));
    } catch {
      // ignore
    }

    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
    });
  };

  const resetEOI = () => {
    setFormData({
      artistEntity: '',
      contactEmail: '',
      fundingTarget: 'NZ On Air — New Music Project',
      projectScope: '',
      audioStemsCount: '8-16 Stems',
      targetTimeline: 'Q3 2026',
    });
    setSubmitted(false);
  };

  return (
    <section id="tab-grants" className="space-y-12 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-[#222] pb-6">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3.5 py-1 mb-3">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span className="text-[10px] font-bold tracking-widest uppercase text-emerald-400 font-mono">
            Aotearoa Compliance & AI Ethics
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-2">
          NZ Grants & Ethical AI Statement
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 max-w-3xl">
          Satisfying local funding bodies including Creative NZ, NZ Music Commission, and NZ On Air compliance requirements with fully transparent data governance.
        </p>
      </div>

      {/* Main Grid: Compliance Overview (Left) & EOI Form (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Ethical Statement & Grant Scorecard (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#121218]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Ethical AI Principles</span>
            </h3>

            <div className="space-y-4 pt-1">
              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs flex-shrink-0 mt-0.5 border border-emerald-500/20">
                  ✓
                </div>
                <div className="text-xs text-gray-300">
                  <strong className="text-white block mb-0.5">Training Dataset Governance</strong>
                  Exclusively trained on public domain audio, custom studio sessions, and explicitly licensed datasets with artist opt-in consent. No uncredited artist scraping.
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs flex-shrink-0 mt-0.5 border border-emerald-500/20">
                  ✓
                </div>
                <div className="text-xs text-gray-300">
                  <strong className="text-white block mb-0.5">NZ On Air & Creative NZ Ready</strong>
                  Portal support and automated milestone reporting structured for local funding audits and public funding deliverables.
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-xs flex-shrink-0 mt-0.5 border border-emerald-500/20">
                  ✓
                </div>
                <div className="text-xs text-gray-300">
                  <strong className="text-white block mb-0.5">Privacy Act 2020 Compliance</strong>
                  User stems, multi-track projects, and collaborative notes stored securely via encrypted Supabase Row Level Security and Clerk profiles.
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Grant Readiness Auditor */}
          <div className="bg-[#121218]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                <FileCheck className="w-4 h-4 text-blue-400" />
                <span>Grant Readiness Auditor</span>
              </h4>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                Score: {auditScore}%
              </span>
            </div>

            <div className="space-y-2">
              {auditChecks.map(check => (
                <div
                  key={check.id}
                  onClick={() => toggleAuditCheck(check.id)}
                  className="p-3 bg-[#0A0A0C] hover:bg-[#15151c] rounded-xl border border-white/5 transition cursor-pointer flex items-center justify-between text-xs group"
                >
                  <span className="text-gray-300 text-[11px] pr-2 group-hover:text-white transition">{check.label}</span>
                  <div
                    className={`w-4 h-4 rounded flex items-center justify-center text-[10px] ${
                      check.checked
                        ? 'bg-emerald-500 text-black font-bold'
                        : 'border border-gray-700 bg-white/5'
                    }`}
                  >
                    {check.checked && '✓'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: EOI Intake Form (7 cols) */}
        <div className="lg:col-span-7 bg-[#121218]/80 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
          <div>
            <h3 className="text-xl font-bold text-white mb-1.5">Expression of Interest (EOI) Intake</h3>
            <p className="text-xs text-gray-400">
              Designed to capture inquiries from local artists, producers, and labels looking to collaborate on NZ On Air and Creative NZ funded projects.
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleEOISubmit} id="eoiForm" className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Artist / Label Entity *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.artistEntity}
                    onChange={(e) => setFormData({ ...formData, artistEntity: e.target.value })}
                    className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition"
                    placeholder="e.g. Aroha Sound / Tūī Records"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Contact Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.contactEmail}
                    onChange={(e) => setFormData({ ...formData, contactEmail: e.target.value })}
                    className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition"
                    placeholder="aroha@music.co.nz"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Target Funding / Project Type *
                  </label>
                  <select
                    value={formData.fundingTarget}
                    onChange={(e) => setFormData({ ...formData, fundingTarget: e.target.value })}
                    className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500 transition"
                  >
                    <option>NZ On Air — New Music Project</option>
                    <option>Creative NZ — Creative Fellowship Fund</option>
                    <option>NZ Music Commission — Capability Grant</option>
                    <option>Pukekohe Studio Recording Residency</option>
                    <option>Independent Commercial Collaboration</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                    Target Studio Stems / Scope
                  </label>
                  <select
                    value={formData.audioStemsCount}
                    onChange={(e) => setFormData({ ...formData, audioStemsCount: e.target.value })}
                    className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-blue-500 transition"
                  >
                    <option>4-8 Stems (Single / Acoustic Vocal)</option>
                    <option>8-16 Stems (Standard Band Arrangement)</option>
                    <option>16-32+ Stems (7.1.4 Dolby Atmos Full Album)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                  Project Scope & Vision *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.projectScope}
                  onChange={(e) => setFormData({ ...formData, projectScope: e.target.value })}
                  placeholder="Outline your musical vision, instrumentation, timeline, and whether you are targeting our Pukekohe physical residency or remote Microsoft Loop workspace..."
                  className="w-full bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition leading-relaxed"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3.5 px-6 rounded-xl transition text-xs sm:text-sm shadow-lg shadow-blue-900/40 flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Expression of Interest</span>
              </button>
            </form>
          ) : (
            <div id="eoiSuccess" className="text-center py-10 space-y-4">
              <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
                <Check className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-bold text-white">EOI Received Successfully</h4>
              <p className="text-xs text-gray-300 max-w-md mx-auto leading-relaxed">
                Thank you for submitting, <strong className="text-white">{formData.artistEntity}</strong>. Our Pukekohe studio curation team and grant liaisons will review your inquiry within 48 hours.
              </p>
              <div className="pt-2">
                <button
                  onClick={resetEOI}
                  className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-semibold transition"
                >
                  Submit Another EOI
                </button>
              </div>
            </div>
          )}

          {/* Submission History Log */}
          {submissionsHistory.length > 0 && (
            <div className="pt-4 border-t border-white/10 space-y-2">
              <div className="flex items-center space-x-1.5 text-[11px] text-gray-400 font-mono">
                <History className="w-3.5 h-3.5 text-blue-400" />
                <span>Local Submission Log ({submissionsHistory.length})</span>
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto">
                {submissionsHistory.map((sub, i) => (
                  <div key={sub.id || i} className="p-2.5 bg-[#0A0A0C] rounded-xl border border-white/5 text-xs flex justify-between items-center">
                    <div>
                      <span className="font-bold text-white">{sub.artistEntity}</span>
                      <span className="text-gray-500 text-[10px] ml-2 font-mono">({sub.fundingTarget})</span>
                    </div>
                    <span className="text-[10px] text-emerald-400 font-mono">✓ Logged</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
