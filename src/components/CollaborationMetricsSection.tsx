import React, { useState, useEffect, useCallback } from 'react';
import { 
  Users, 
  Cpu, 
  CheckCircle2, 
  RefreshCw, 
  Activity, 
  Layers, 
  Play, 
  Pause, 
  ArrowUpRight, 
  Radio, 
  Clock, 
  Sparkles, 
  Server, 
  Zap, 
  FileText,
  Volume2,
  TrendingUp
} from 'lucide-react';
import { TabType } from '../types';

interface CollaborationMetricsSectionProps {
  setActiveTab?: (tab: TabType) => void;
}

interface ActivityEvent {
  id: string;
  time: string;
  userOrAgent: string;
  type: 'agent' | 'user' | 'system';
  action: string;
  target: string;
  tag: string;
}

interface AgentTelemetry {
  id: string;
  name: string;
  role: string;
  status: 'Processing' | 'Standby' | 'Active';
  load: number;
  currentTask: string;
  completedToday: number;
}

interface LoopRoom {
  id: string;
  name: string;
  activeUsers: number;
  currentTrack: string;
  status: 'Live Jam' | 'Stem Review' | 'Mixdown' | 'Documentation';
  collaborators: string[];
}

export const CollaborationMetricsSection: React.FC<CollaborationMetricsSectionProps> = ({ setActiveTab }) => {
  // Metrics state
  const [activeUsers, setActiveUsers] = useState<number>(36);
  const [activeUsersDelta, setActiveUsersDelta] = useState<number>(2);
  
  const [activeAgents, setActiveAgents] = useState<number>(5);
  const [totalAgents] = useState<number>(6);
  
  const [tasksCompleted, setTasksCompleted] = useState<number>(148);
  const [tasksCompletedDelta, setTasksCompletedDelta] = useState<number>(3);
  
  const [stemsRendered, setStemsRendered] = useState<number>(94);
  const [systemLatency, setSystemLatency] = useState<number>(18);
  const [gpuClusterLoad, setGpuClusterLoad] = useState<number>(68);

  // Timer & Control State
  const [secondsRemaining, setSecondsRemaining] = useState<number>(15);
  const [isAutoUpdating, setIsAutoUpdating] = useState<boolean>(true);
  const [isUpdatingFlash, setIsUpdatingFlash] = useState<boolean>(false);
  const [lastUpdatedTime, setLastUpdatedTime] = useState<string>('Just now');

  // Agent Pipeline Status
  const [agents, setAgents] = useState<AgentTelemetry[]>([
    {
      id: 'agent-1',
      name: 'Agent 01: Project Coordinator',
      role: 'Context Router & MAS Task Dispatcher',
      status: 'Active',
      load: 72,
      currentTask: 'Routing 8-stem arrangement to Franklin GPU node',
      completedToday: 38,
    },
    {
      id: 'agent-2',
      name: 'Agent 02: Prompt-to-Audio',
      role: 'WAV & MIDI Synthesizer',
      status: 'Processing',
      load: 89,
      currentTask: 'Generating atmospheric pad stems (24-bit / 96kHz)',
      completedToday: 29,
    },
    {
      id: 'agent-3',
      name: 'Agent 03: Spatial DSP Engine',
      role: '7.1.4 Dolby Atmos Binaural Panner',
      status: 'Processing',
      load: 94,
      currentTask: 'Spatializing vocal reverbs for Pukekohe Control Room A',
      completedToday: 31,
    },
    {
      id: 'agent-4',
      name: 'Agent 04: Cultural Ethics & Te Reo',
      role: 'Indigenous Data Sovereignty Auditor',
      status: 'Active',
      load: 45,
      currentTask: 'Validating Taonga Pūoro sample provenance & metadata',
      completedToday: 18,
    },
    {
      id: 'agent-5',
      name: 'Agent 05: Stem Mastering Agent',
      role: 'LUFS & True-Peak Compliance Engine',
      status: 'Processing',
      load: 81,
      currentTask: 'Mastering broadcast stem bus (-14 LUFS integrated)',
      completedToday: 24,
    },
    {
      id: 'agent-6',
      name: 'Agent 06: Grant & Documentation',
      role: 'NZ On Air & CNZ Dossier Generator',
      status: 'Standby',
      load: 15,
      currentTask: 'Awaiting EOI submission data sync from web portal',
      completedToday: 8,
    },
  ]);

  // Active Loop Workspace Rooms
  const [loopRooms] = useState<LoopRoom[]>([
    {
      id: 'room-1',
      name: 'Pukekohe Hybrid Session — Room A',
      activeUsers: 8,
      currentTrack: 'Te Ara Hou (Electro-Acoustic)',
      status: 'Live Jam',
      collaborators: ['Wiremu K.', 'Aroha T.', 'Liam P.', 'ASL-Agent-01', 'ASL-Agent-03'],
    },
    {
      id: 'room-2',
      name: 'Dolby Atmos 7.1.4 Spatial Mix Lab',
      activeUsers: 6,
      currentTrack: 'Franklin Dusk (Immersive Suite)',
      status: 'Mixdown',
      collaborators: ['Elena V.', 'Marcus S.', 'ASL-Agent-03', 'ASL-Agent-05'],
    },
    {
      id: 'room-3',
      name: 'NZ On Air Music Project Dossier',
      activeUsers: 4,
      currentTrack: 'Aotearoa Fellowship 2026',
      status: 'Documentation',
      collaborators: ['Sarah H.', 'Tane M.', 'ASL-Agent-06'],
    },
    {
      id: 'room-4',
      name: 'Wellington Remote Vocal Tracking',
      activeUsers: 5,
      currentTrack: 'Moana Reverb Pass',
      status: 'Stem Review',
      collaborators: ['Dave R.', 'Chloe N.', 'ASL-Agent-02', 'ASL-Agent-04'],
    },
  ]);

  // Live Activity Stream
  const [activityFeed, setActivityFeed] = useState<ActivityEvent[]>([
    {
      id: 'evt-1',
      time: '12s ago',
      userOrAgent: 'Agent 03 (Spatial DSP)',
      type: 'agent',
      action: 'completed binaural Atmos rendering for',
      target: 'Track #04 "Franklin Dusk"',
      tag: 'DSP_RENDER',
    },
    {
      id: 'evt-2',
      time: '28s ago',
      userOrAgent: 'Wiremu K. (Producer)',
      type: 'user',
      action: 'locked stem bus #02 in Microsoft Loop workspace',
      target: 'Waiata Master Workspace',
      tag: 'STEM_LOCK',
    },
    {
      id: 'evt-3',
      time: '45s ago',
      userOrAgent: 'Agent 04 (Ethics QA)',
      type: 'agent',
      action: 'verified Te Reo phonetic cadence & metadata provenance',
      target: 'Waiata #01 Stem Package',
      tag: 'ETHICS_PASS',
    },
    {
      id: 'evt-4',
      time: '1m ago',
      userOrAgent: 'Aroha Sound',
      type: 'user',
      action: 'submitted EOI for NZ On Air New Music Project',
      target: 'Pukekohe Residency Hub',
      tag: 'EOI_SUBMIT',
    },
    {
      id: 'evt-5',
      time: '1m 20s ago',
      userOrAgent: 'Agent 01 (Coordinator)',
      type: 'agent',
      action: 'reallocated GPU burst compute to Franklin local cluster',
      target: 'Local GPU Node 01',
      tag: 'CLUSTER_REBALANCE',
    },
  ]);

  // Function to simulate dynamic telemetry updates (every 15s or manual trigger)
  const triggerTelemetryUpdate = useCallback(() => {
    setIsUpdatingFlash(true);

    // 1. Update Active Users (random drift within 28-44)
    setActiveUsers((prev) => {
      const delta = Math.floor(Math.random() * 5) - 2; // -2 to +2
      const nextVal = Math.max(28, Math.min(46, prev + delta));
      setActiveUsersDelta(nextVal - prev);
      return nextVal;
    });

    // 2. Update AI Agents Processing (4 to 6)
    setActiveAgents(() => {
      const activeCount = Math.random() > 0.3 ? 5 : (Math.random() > 0.5 ? 6 : 4);
      return activeCount;
    });

    // 3. Increment Tasks Completed Today
    const taskInc = Math.floor(Math.random() * 3) + 1; // +1 to +3
    setTasksCompleted((prev) => prev + taskInc);
    setTasksCompletedDelta(taskInc);

    // 4. Update secondary metrics
    setStemsRendered((prev) => prev + (Math.random() > 0.4 ? 1 : 0));
    setSystemLatency(Math.floor(16 + Math.random() * 8)); // 16-24ms
    setGpuClusterLoad(Math.floor(62 + Math.random() * 26)); // 62-88%

    // 5. Update random agent statuses
    setAgents((prev) =>
      prev.map((agent, index) => {
        const loadDelta = Math.floor(Math.random() * 15) - 7;
        const newLoad = Math.max(10, Math.min(99, agent.load + loadDelta));
        const newStatus = newLoad > 75 ? 'Processing' : newLoad > 30 ? 'Active' : 'Standby';
        const taskIncrement = index % 2 === 0 && Math.random() > 0.5 ? 1 : 0;

        return {
          ...agent,
          load: newLoad,
          status: newStatus,
          completedToday: agent.completedToday + taskIncrement,
        };
      })
    );

    // 6. Prepend a new dynamic activity log event
    const dynamicEvents: ActivityEvent[] = [
      {
        id: `evt-${Date.now()}-1`,
        time: 'Just now',
        userOrAgent: 'Agent 02 (Prompt-to-Audio)',
        type: 'agent',
        action: 'generated 16-bar melodic variation from text prompt',
        target: 'Loop Workspace Stem Bus B',
        tag: 'STEM_GEN',
      },
      {
        id: `evt-${Date.now()}-2`,
        time: 'Just now',
        userOrAgent: 'Elena V. (Audio Director)',
        type: 'user',
        action: 'applied 7.1.4 Dolby Atmos pan automation curve',
        target: 'Room A Control Matrix',
        tag: 'PAN_AUTOMATE',
      },
      {
        id: `evt-${Date.now()}-3`,
        time: 'Just now',
        userOrAgent: 'Agent 05 (Mastering)',
        type: 'agent',
        action: 'calibrated true-peak ceiling (-0.8 dBTP) across 8 stems',
        target: 'NZ On Air Master Export',
        tag: 'MASTER_PASS',
      },
      {
        id: `evt-${Date.now()}-4`,
        time: 'Just now',
        userOrAgent: 'Tane M. (Sound Artist)',
        type: 'user',
        action: 'synchronized hardware MIDI controller with MAS Hub',
        target: 'Franklin Local Bus',
        tag: 'MIDI_SYNC',
      },
      {
        id: `evt-${Date.now()}-5`,
        time: 'Just now',
        userOrAgent: 'Agent 01 (Coordinator)',
        type: 'agent',
        action: 'dispatched parallel stem quantization to 3 sub-agents',
        target: 'Loop Workspace Queue',
        tag: 'MAS_DISPATCH',
      },
    ];

    const randomNewEvent = dynamicEvents[Math.floor(Math.random() * dynamicEvents.length)];

    setActivityFeed((prev) => [randomNewEvent, ...prev.slice(0, 7)]);
    setLastUpdatedTime(new Date().toLocaleTimeString());
    setSecondsRemaining(15);

    // Reset visual flash after 800ms
    setTimeout(() => {
      setIsUpdatingFlash(false);
    }, 800);
  }, []);

  // 1-second interval timer for the 15-second countdown ticker
  useEffect(() => {
    if (!isAutoUpdating) return;

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          triggerTelemetryUpdate();
          return 15;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isAutoUpdating, triggerTelemetryUpdate]);

  return (
    <section id="tab-metrics" className="space-y-10 animate-fadeIn">
      {/* Header */}
      <div className="border-b border-[#222] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-3.5 py-1 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
            <span className="text-[10px] font-bold tracking-widest uppercase text-blue-400 font-mono">
              Live Telemetry & Activity Engine
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-2">
            Collaboration Metrics
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 max-w-3xl">
            Real-time simulated telemetry tracking active co-creators in the Microsoft Loop workspace, distributed AI agent workloads across our Multi-Agent System (MAS), and daily audio production throughput.
          </p>
        </div>

        {/* Real-Time Sync & Countdown Control Bar */}
        <div className="glass-card rounded-2xl p-3.5 sm:p-4 min-w-[280px] flex items-center justify-between space-x-3">
          <div className="flex items-center space-x-3">
            <div className="relative flex items-center justify-center">
              {/* Circular or Radial Progress Indicator */}
              <div className="w-10 h-10 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center font-mono text-xs font-bold text-blue-400">
                {isAutoUpdating ? `${secondsRemaining}s` : 'PAUSED'}
              </div>
            </div>
            <div>
              <span className="text-[9px] uppercase font-mono text-gray-500 block tracking-wider">
                Telemetry Refresh
              </span>
              <div className="flex items-center space-x-1.5">
                <span className={`w-2 h-2 rounded-full ${isAutoUpdating ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`}></span>
                <span className="text-xs font-bold text-white font-mono">
                  {isAutoUpdating ? 'Live (Every 15s)' : 'Paused'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              onClick={() => setIsAutoUpdating(!isAutoUpdating)}
              className="p-2 text-gray-400 hover:text-white rounded-xl hover:bg-white/5 border border-white/5 transition"
              title={isAutoUpdating ? 'Pause automatic refresh' : 'Resume automatic refresh'}
            >
              {isAutoUpdating ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-emerald-400" />}
            </button>
            <button
              onClick={triggerTelemetryUpdate}
              className={`p-2 text-gray-400 hover:text-white rounded-xl hover:bg-white/5 border border-white/5 transition ${
                isUpdatingFlash ? 'text-blue-400 rotate-180 transition-transform duration-500' : ''
              }`}
              title="Trigger instant simulation burst"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Primary KPI Grid: The 3 Core Requested Metrics + 3 High-Value Telemetry Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric 1: Active Users in Loop Workspace */}
        <div className={`glass-card-interactive rounded-2xl sm:rounded-3xl p-6 relative overflow-hidden transition-all duration-300 ${
          isUpdatingFlash ? 'border-blue-500/60 shadow-blue-900/30' : ''
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2.5 text-blue-400">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
                <Users className="w-4 h-4 text-blue-400" />
              </div>
              <span className="text-xs font-bold text-gray-300 uppercase tracking-wider font-mono">
                Workspace Load
              </span>
            </div>
            <span className="flex items-center space-x-1 text-[11px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              <TrendingUp className="w-3 h-3" />
              <span>{activeUsersDelta >= 0 ? `+${activeUsersDelta}` : activeUsersDelta}</span>
            </span>
          </div>

          <h3 className="text-gray-400 text-xs font-medium uppercase tracking-wider">
            Active Users in Loop Workspace
          </h3>
          <div className="flex items-baseline space-x-3 mt-2">
            <span className="text-4xl sm:text-5xl font-black text-white tracking-tight font-mono">
              {activeUsers}
            </span>
            <span className="text-xs text-gray-400 font-mono">co-creators connected</span>
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-2 text-[10px] text-gray-400 font-mono">
            <div>
              <span className="text-gray-500 block">Pukekohe Studio:</span>
              <span className="text-white font-bold">12 On-Premise</span>
            </div>
            <div>
              <span className="text-gray-500 block">Remote NZ Hubs:</span>
              <span className="text-blue-400 font-bold">{activeUsers - 12} Connected</span>
            </div>
          </div>
        </div>

        {/* Metric 2: AI Agents Processing */}
        <div className={`glass-card-interactive rounded-2xl sm:rounded-3xl p-6 relative overflow-hidden transition-all duration-300 ${
          isUpdatingFlash ? 'border-purple-500/60 shadow-purple-900/30' : ''
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2.5 text-purple-400">
              <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-purple-400" />
              </div>
              <span className="text-xs font-bold text-gray-300 uppercase tracking-wider font-mono">
                MAS Cluster
              </span>
            </div>
            <span className="text-[11px] font-mono font-bold text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
              GPU Load: {gpuClusterLoad}%
            </span>
          </div>

          <h3 className="text-gray-400 text-xs font-medium uppercase tracking-wider">
            AI Agents Processing
          </h3>
          <div className="flex items-baseline space-x-3 mt-2">
            <span className="text-4xl sm:text-5xl font-black text-white tracking-tight font-mono">
              {activeAgents} <span className="text-xl text-gray-500 font-normal">/ {totalAgents}</span>
            </span>
            <span className="text-xs text-purple-400 font-mono font-semibold">Active Parallel Nodes</span>
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-2 text-[10px] text-gray-400 font-mono">
            <div>
              <span className="text-gray-500 block">Avg Response:</span>
              <span className="text-emerald-400 font-bold">{systemLatency}ms Low-Latency</span>
            </div>
            <div>
              <span className="text-gray-500 block">Queue Status:</span>
              <span className="text-white font-bold">Optimal / No Jitter</span>
            </div>
          </div>
        </div>

        {/* Metric 3: Tasks Completed Today */}
        <div className={`glass-card-interactive rounded-2xl sm:rounded-3xl p-6 relative overflow-hidden transition-all duration-300 ${
          isUpdatingFlash ? 'border-emerald-500/60 shadow-emerald-900/30' : ''
        }`}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2.5 text-emerald-400">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <span className="text-xs font-bold text-gray-300 uppercase tracking-wider font-mono">
                Daily Velocity
              </span>
            </div>
            <span className="text-[11px] font-mono font-bold text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              +{tasksCompletedDelta} last tick
            </span>
          </div>

          <h3 className="text-gray-400 text-xs font-medium uppercase tracking-wider">
            Tasks Completed Today
          </h3>
          <div className="flex items-baseline space-x-3 mt-2">
            <span className="text-4xl sm:text-5xl font-black text-white tracking-tight font-mono">
              {tasksCompleted}
            </span>
            <span className="text-xs text-gray-400 font-mono">automated actions</span>
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-2 text-[10px] text-gray-400 font-mono">
            <div>
              <span className="text-gray-500 block">Throughput:</span>
              <span className="text-white font-bold">~18.4 tasks / hr</span>
            </div>
            <div>
              <span className="text-gray-500 block">Stems Rendered:</span>
              <span className="text-emerald-400 font-bold">{stemsRendered} Tracks Synced</span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section: Live Agent Telemetry Pipeline (Left 7 cols) & Live Activity Stream (Right 5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Agent Telemetry & Load Matrix (7 cols) */}
        <div className="lg:col-span-7 glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Server className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">
                  Cluster Execution State
                </span>
                <h3 className="text-base font-bold text-white">
                  Multi-Agent System (MAS) Live Load Matrix
                </h3>
              </div>
            </div>

            <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">
              6 Sub-Agents Synced
            </span>
          </div>

          <div className="space-y-4">
            {agents.map((agent) => {
              const isHighLoad = agent.load > 80;
              const isStandby = agent.status === 'Standby';

              return (
                <div
                  key={agent.id}
                  className="p-4 glass-card-subtle rounded-2xl hover:border-white/15 transition space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-white block">{agent.name}</span>
                      <span className="text-[10px] text-gray-500 font-mono">{agent.role}</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span
                        className={`text-[9px] px-2.5 py-0.5 rounded-full font-mono uppercase font-bold ${
                          agent.status === 'Processing'
                            ? 'bg-purple-500/10 text-purple-300 border border-purple-500/20 animate-pulse'
                            : agent.status === 'Active'
                            ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                            : 'bg-white/5 text-gray-400 border border-white/5'
                        }`}
                      >
                        {agent.status}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400 bg-white/5 px-2 py-0.5 rounded-md">
                        {agent.load}% load
                      </span>
                    </div>
                  </div>

                  {/* Load Progress Bar */}
                  <div className="w-full bg-[#15151c] rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        isHighLoad
                          ? 'bg-gradient-to-r from-blue-500 to-purple-500'
                          : isStandby
                          ? 'bg-gray-700'
                          : 'bg-blue-500'
                      }`}
                      style={{ width: `${agent.load}%` }}
                    ></div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-gray-400 font-mono pt-1">
                    <span className="truncate max-w-[280px] sm:max-w-md text-gray-300">
                      <span className="text-blue-400">Current:</span> {agent.currentTask}
                    </span>
                    <span className="text-gray-500 flex-shrink-0 ml-2">
                      {agent.completedToday} tasks done
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Activity Stream Feed (5 cols) */}
        <div className="lg:col-span-5 glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">
                  Real-Time Event Stream
                </span>
                <h3 className="text-base font-bold text-white">Live Activity Log</h3>
              </div>
            </div>

            <div className="flex items-center space-x-1.5 text-[10px] font-mono text-emerald-400">
              <Radio className="w-3 h-3 animate-pulse" />
              <span>Streaming</span>
            </div>
          </div>

          {/* Stream List */}
          <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
            {activityFeed.map((evt, i) => (
              <div
                key={evt.id || i}
                className="p-3.5 glass-card-subtle rounded-xl text-xs space-y-1.5 hover:border-white/15 transition"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        evt.type === 'agent' ? 'bg-purple-400' : 'bg-blue-400'
                      }`}
                    ></span>
                    <span className="font-bold text-white font-mono text-[11px]">
                      {evt.userOrAgent}
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-500 font-mono">{evt.time}</span>
                </div>

                <p className="text-[11px] text-gray-300 leading-snug">
                  {evt.action} <span className="text-blue-400 font-medium">{evt.target}</span>
                </p>

                <div className="flex justify-end">
                  <span className="text-[9px] font-mono text-gray-500 bg-white/5 px-2 py-0.5 rounded">
                    #{evt.tag}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 glass-card-subtle rounded-xl text-[11px] text-gray-400 flex items-center justify-between font-mono">
            <span>Last Sync Time:</span>
            <span className="text-white font-bold">{lastUpdatedTime}</span>
          </div>
        </div>
      </div>

      {/* Bottom Section: Active Microsoft Loop Co-Creation Rooms */}
      <div className="glass-card rounded-2xl sm:rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">
                Distributed Co-Creation Hubs
              </span>
              <h3 className="text-lg font-bold text-white">
                Active Microsoft Loop Collaborative Rooms
              </h3>
            </div>
          </div>

          {setActiveTab && (
            <button
              onClick={() => {
                setActiveTab('loop');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center space-x-1.5 text-xs text-blue-400 hover:text-blue-300 font-mono bg-blue-500/10 hover:bg-blue-500/20 px-3.5 py-1.5 rounded-xl border border-blue-500/20 transition self-start sm:self-auto"
            >
              <span>Open Loop Workspace</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {loopRooms.map((room) => (
            <div
              key={room.id}
              className="p-5 glass-card-interactive rounded-2xl border-white/5 hover:border-blue-500/30 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono uppercase text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20">
                    {room.status}
                  </span>
                  <span className="text-[10px] font-mono text-gray-400 flex items-center space-x-1">
                    <Users className="w-3 h-3 text-emerald-400" />
                    <span>{room.activeUsers} Active</span>
                  </span>
                </div>

                <h4 className="text-xs font-bold text-white leading-snug">{room.name}</h4>
                <p className="text-[11px] text-gray-400 italic">"{room.currentTrack}"</p>
              </div>

              <div className="pt-3 border-t border-white/5 space-y-1.5">
                <span className="text-[9px] uppercase font-mono text-gray-500 block">Collaborators in Room:</span>
                <div className="flex flex-wrap gap-1">
                  {room.collaborators.map((c, idx) => (
                    <span
                      key={idx}
                      className={`text-[9px] font-mono px-2 py-0.5 rounded-md ${
                        c.startsWith('ASL-')
                          ? 'bg-purple-500/10 text-purple-300 border border-purple-500/20'
                          : 'bg-white/5 text-gray-300 border border-white/5'
                      }`}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
