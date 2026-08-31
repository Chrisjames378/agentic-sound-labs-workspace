import React, { useState } from 'react';
import { AgentInfo } from '../types';
import { 
  Bot, 
  Music, 
  Activity, 
  Sliders, 
  CheckCircle, 
  Share2, 
  Play, 
  Square, 
  Cpu, 
  Terminal,
  Zap,
  Radio
} from 'lucide-react';
import { audioEngine } from '../utils/audioSynth';

export const EcosystemSection: React.FC = () => {
  const agents: AgentInfo[] = [
    {
      id: 'agent-1',
      number: '01',
      name: 'The Orchestrator',
      role: 'Master Logic & Sequence Routing',
      description:
        'Manages real-time logic routing, dynamic role allocation, and operational sequence between all specialized agents to eliminate context loss.',
      capabilities: ['Dynamic Role Allocation', 'Context State Synchronization', 'Operational Sequence Routing'],
      techStack: 'Graph Neural Networks + Cloud Run Task Queues',
      status: 'active',
      icon: 'bot',
    },
    {
      id: 'agent-2',
      number: '02',
      name: 'The Harmonic Strategist',
      role: 'Compositional Blueprints & Scale Theory',
      description:
        'Evaluates composition blueprints, tracks tempo curves, enforces chosen musical scales, and maps overall narrative movement.',
      capabilities: ['Modal Scale Enforcement', 'Tempo Map Tracking', 'Chord Cadence Prediction'],
      techStack: 'Music Theory Heuristics + Transformer Latent Matrix',
      status: 'active',
      icon: 'music',
    },
    {
      id: 'agent-3',
      number: '03',
      name: 'The MIDI Reinforcement Agent',
      role: 'High-Precision Note Data Synthesis',
      description:
        'Executes high-precision note data creation via reinforcement learning algorithms optimized for multi-hand arrangements.',
      capabilities: ['Reinforcement Learning MIDI Synthesis', 'Micro-Timing Humanization', 'Polyphonic Voice Leading'],
      techStack: 'Deep Q-Learning + Polyphonic Reward Functions',
      status: 'active',
      icon: 'activity',
    },
    {
      id: 'agent-4',
      number: '04',
      name: 'The Sound Designer',
      role: 'Synthesizer Macro & Wavetable Morphing',
      description:
        'Translates natural language descriptions into macro synthesizer parameters, wavetables, and physical effect processors.',
      capabilities: ['Natural Language Synth Patching', 'Wavetable Morphing', 'Spatial FX Routing'],
      techStack: 'DSP Parameter Inversion + Neural Wavetable Generative Engine',
      status: 'active',
      icon: 'sliders',
    },
    {
      id: 'agent-5',
      number: '05',
      name: 'The Performance Evaluator',
      role: 'Mastering Analysis & LUFS Target Auditing',
      description:
        'Runs internal critique loops against reference masters, analyzing structural density, harmonic clashes, and loudness targets.',
      capabilities: ['LUFS Metering & Headroom Analysis', 'Harmonic Collision Detection', 'Spectral Balance Verification'],
      techStack: 'EBU R128 Loudness DSP + FFT Spectral Contrast Checkers',
      status: 'active',
      icon: 'check-circle',
    },
    {
      id: 'agent-6',
      number: '06',
      name: 'The Collaborative Liaison',
      role: 'Microsoft Loop & Cloud Session Sync',
      description:
        'Orchestrates cloud task synchronicity, compiles system logs, and formats live tracking blocks optimized for Microsoft Loop.',
      capabilities: ['Microsoft Loop Workspace Synchronization', 'Automated Session Stem Tagging', 'Collaborative Audit Trail'],
      techStack: 'Fluid Framework + Real-time WebSockets + Supabase',
      status: 'active',
      icon: 'share-2',
    },
  ];

  const [selectedAgent, setSelectedAgent] = useState<AgentInfo>(agents[0]);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [simLogs, setSimLogs] = useState<string[]>([
    'System initialized. System Audio Orchestration Layer standby at Pukekohe node.',
    '6/6 Agents verified and connected via local low-latency gRPC bus.',
  ]);

  const presetPrompts = [
    { title: 'Cinematic Ambient in F# Dorian', scale: 'F# Dorian', lufs: '-14 LUFS', mode: 'ambient' as const },
    { title: '7.1.4 Dolby Atmos Stem Split', scale: 'A Minor Pentatonic', lufs: '-16 LUFS Spatial', mode: 'atmos' as const },
    { title: 'Hyper-Fast Polyphonic Arp 130 BPM', scale: 'D Minor Aeolian', lufs: '-12 LUFS Master', mode: 'harmonic' as const },
  ];

  const [selectedPreset, setSelectedPreset] = useState(presetPrompts[0]);

  const triggerMultiAgentRun = () => {
    if (simulationRunning) {
      audioEngine.stopSimulation();
      setSimulationRunning(false);
      setActiveStep(-1);
      return;
    }

    setSimulationRunning(true);
    setSimLogs([
      `[PROMPT DISPATCH] Initializing session: "${selectedPreset.title}"`,
      `Target scale: ${selectedPreset.scale} | Target loudness: ${selectedPreset.lufs}`,
    ]);

    audioEngine.startSimulation(selectedPreset.mode);

    // Step through each agent sequentially
    const steps = [
      { step: 0, log: 'AGENT 01 [Orchestrator]: Analyzing track intent and parsing context token DAG.' },
      { step: 1, log: `AGENT 02 [Harmonic Strategist]: Locked scale to ${selectedPreset.scale}. Generated 16-bar cadence.` },
      { step: 2, log: 'AGENT 03 [MIDI Agent]: Synthesizing polyphonic multi-hand arpeggiation with 12ms humanized jitter.' },
      { step: 3, log: 'AGENT 04 [Sound Designer]: Modulating wavetable cutoff at 650Hz with 7.1.4 spatial pan automation.' },
      { step: 4, log: `AGENT 05 [Performance Evaluator]: Verified zero phase cancellation. Peak headroom +0.8dB. Loudness ${selectedPreset.lufs}.` },
      { step: 5, log: 'AGENT 06 [Collaborative Liaison]: Synced stem metadata & telemetry card into Microsoft Loop workspace.' },
    ];

    steps.forEach(({ step, log }, index) => {
      setTimeout(() => {
        setActiveStep(step);
        setSelectedAgent(agents[step]);
        setSimLogs(prev => [...prev, log]);
        if (index === steps.length - 1) {
          setTimeout(() => {
            setSimLogs(prev => [...prev, '✓ Multi-Agent Pipeline Completed. Stems routed to Pukekohe Studio Buffer.']);
          }, 600);
        }
      }, (index + 1) * 800);
    });
  };

  return (
    <section id="tab-ecosystem" className="space-y-12 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#222] pb-8 gap-4">
        <div className="md:max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-3.5 py-1 mb-4">
            <Cpu className="w-3.5 h-3.5 text-blue-400" />
            <span className="text-[10px] font-bold tracking-widest uppercase text-blue-400 font-mono">
              Autonomous Role Allocation
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-2">The Multi-Agent Orchestration Layer</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            System Audio coordinates six autonomous, specialized AI agents to execute complex production tasks seamlessly inside your digital audio workstation.
          </p>
        </div>

        {/* Live status badge */}
        <div className="flex items-center space-x-3 glass-pill px-4 py-2 rounded-xl text-xs font-mono">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
          <span className="text-gray-300">Cluster Status: <span className="text-emerald-400 font-bold">6 Active Agents</span></span>
        </div>
      </div>

      {/* 6 Agent Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {agents.map((agent, index) => {
          const isSelected = selectedAgent.id === agent.id;
          const isStepActive = activeStep === index;

          return (
            <div
              key={agent.id}
              onClick={() => setSelectedAgent(agent)}
              className={`glass-card-interactive rounded-2xl sm:rounded-3xl p-6 relative overflow-hidden ${
                isStepActive
                  ? 'border-emerald-400 ring-2 ring-emerald-500/30 shadow-emerald-500/10'
                  : isSelected
                  ? 'border-blue-500 ring-1 ring-blue-500/30 bg-[#15151c]/90'
                  : 'hover:border-blue-500/40'
              }`}
            >
              {isStepActive && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 to-blue-500 animate-pulse"></div>
              )}

              <div className="flex items-center justify-between mb-5">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-black text-xs transition shadow-md ${
                    isStepActive
                      ? 'bg-emerald-500 text-black'
                      : isSelected
                      ? 'bg-blue-600 text-white'
                      : 'bg-blue-500/10 text-blue-400 group-hover:bg-blue-600 group-hover:text-white'
                  }`}
                >
                  {agent.number}
                </div>
                <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-400">
                  {agent.role.split(' ')[0]}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition">
                {agent.name}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">
                {agent.description}
              </p>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
                <span className="text-gray-500 font-mono">Specialization</span>
                <span className="text-blue-400 font-medium">{agent.capabilities[0]}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Multi-Agent Orchestration Playground */}
      <div className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-4 border-b border-white/10 gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-blue-400 mb-1">
              <Zap className="w-4 h-4" />
              <span>Interactive Agent Dispatch Simulator</span>
            </div>
            <h3 className="text-xl font-bold text-white">Live Multi-Agent Chain of Execution</h3>
            <p className="text-xs text-gray-400">
              Select a production blueprint preset to watch the 6 agents negotiate harmonic scales, synthesize notes, and package Loop notes in real-time.
            </p>
          </div>

          {/* Preset Selector */}
          <div className="flex flex-wrap items-center gap-2">
            {presetPrompts.map((preset) => (
              <button
                key={preset.title}
                disabled={simulationRunning}
                onClick={() => setSelectedPreset(preset)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                  selectedPreset.title === preset.title
                    ? 'bg-blue-600/30 border-blue-500 text-white'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                {preset.title.split(' ')[0]} {preset.title.split(' ')[1]}
              </button>
            ))}

            <button
              onClick={triggerMultiAgentRun}
              className={`px-5 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 ${
                simulationRunning
                  ? 'bg-amber-600 hover:bg-amber-500 text-white'
                  : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/40'
              }`}
            >
              {simulationRunning ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
              <span>{simulationRunning ? 'Halt Orchestration' : 'Dispatch 6x Agent Run'}</span>
            </button>
          </div>
        </div>

        {/* Live Execution Pipeline Visualizer */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {agents.map((ag, i) => {
            const isDone = activeStep > i;
            const isCurrent = activeStep === i;
            return (
              <div
                key={ag.id}
                className={`p-3.5 rounded-xl border text-center transition ${
                  isCurrent
                    ? 'bg-blue-600/20 border-blue-400 shadow-md ring-1 ring-blue-400'
                    : isDone
                    ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                    : 'bg-[#0A0A0C] border-white/5 text-gray-500'
                }`}
              >
                <div className="text-[10px] font-mono uppercase mb-1">Step {ag.number}</div>
                <div className="text-xs font-bold truncate text-white">{ag.name.replace('The ', '')}</div>
                <div className="text-[10px] font-mono mt-1">
                  {isCurrent ? (
                    <span className="text-blue-400 flex items-center justify-center space-x-1">
                      <Radio className="w-2.5 h-2.5 animate-pulse" />
                      <span>Processing...</span>
                    </span>
                  ) : isDone ? (
                    <span className="text-emerald-400">✓ Completed</span>
                  ) : (
                    <span>Standby</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Real-time Agent Terminal Logs */}
        <div className="bg-[#0A0A0C] border border-white/5 rounded-xl p-4 font-mono text-xs text-gray-300 space-y-1.5 max-h-48 overflow-y-auto shadow-inner">
          <div className="flex items-center justify-between text-[10px] text-gray-500 border-b border-white/5 pb-2 mb-2">
            <span className="flex items-center space-x-1.5">
              <Terminal className="w-3 h-3 text-blue-400" />
              <span>SYSTEM AUDIO KERNEL LOGS — PUKEKOHE NODE (NZ-NORTH-1)</span>
            </span>
            <span className="text-emerald-400">● LIVE BUS</span>
          </div>
          {simLogs.map((log, index) => (
            <div key={index} className="text-gray-300 flex items-start space-x-2 leading-relaxed">
              <span className="text-blue-500 select-none">&gt;</span>
              <span className={log.includes('✓') ? 'text-emerald-400 font-semibold' : log.includes('AGENT') ? 'text-blue-300' : 'text-gray-400'}>
                {log}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
