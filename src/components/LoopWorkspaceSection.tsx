import React, { useState } from 'react';
import { TaskCard, TabType } from '../types';
import { 
  FileText, 
  Kanban, 
  Plus, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Send, 
  Copy, 
  Check, 
  Sliders, 
  Headphones, 
  Sparkles,
  Users,
  Activity,
  ArrowRight
} from 'lucide-react';

interface LoopWorkspaceSectionProps {
  setActiveTab?: (tab: TabType) => void;
}

export const LoopWorkspaceSection: React.FC<LoopWorkspaceSectionProps> = ({ setActiveTab }) => {
  const [tasks, setTasks] = useState<TaskCard[]>([
    {
      id: 'task-1',
      code: 'TASK-301',
      title: 'Creative NZ Milestone Report',
      status: 'In Review',
      category: 'Funding & Compliance',
      assignee: 'Grant Liaison',
      priority: 'High',
      dueDate: 'Friday 5:00 PM',
    },
    {
      id: 'task-2',
      code: 'TASK-302',
      title: 'Pukekohe Facility Acoustic Design',
      status: 'Completed',
      category: 'Physical Studio',
      assignee: 'Acoustic Lead',
      priority: 'Critical',
      dueDate: 'Completed',
    },
    {
      id: 'task-3',
      code: 'TASK-303',
      title: 'NZ On Air EOI Pipeline Integration',
      status: 'In Progress',
      category: 'Software Architecture',
      assignee: 'Lead Engineer',
      priority: 'High',
      dueDate: 'Tomorrow',
    },
    {
      id: 'task-4',
      code: 'TASK-304',
      title: '7.1.4 Dolby Atmos Calibration Matrix',
      status: 'In Progress',
      category: 'Studio Hardware',
      assignee: 'Sound Designer',
      priority: 'Medium',
      dueDate: 'Next Week',
    },
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Collaborative stem notes state
  const [collaborativeNotes, setCollaborativeNotes] = useState([
    {
      author: 'Lead Engineer',
      avatar: 'LE',
      color: 'bg-blue-600',
      time: '10 mins ago',
      text: 'Applied 24-bit 96kHz stem denoiser across vocal bus. Sub-bass fundamental tuned to 43.6 Hz for Pukekohe acoustic room spec.',
    },
    {
      author: 'Producer',
      avatar: 'PR',
      color: 'bg-indigo-600',
      time: '4 mins ago',
      text: 'Creative NZ grant reviewer requested verification of local artist stem ownership contracts before round close.',
    },
    {
      author: 'AI Collaborative Liaison',
      avatar: 'AI',
      color: 'bg-purple-600',
      time: 'Just now',
      text: 'Automated gain staging and LUFS normalization (-14.1 integrated) applied. Sync card TASK-301 updated with audit hash.',
    },
  ]);

  const [newComment, setNewComment] = useState('');

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setCollaborativeNotes(prev => [
      ...prev,
      {
        author: 'You (Studio Collaborator)',
        avatar: 'ME',
        color: 'bg-emerald-600',
        time: 'Just now',
        text: newComment.trim(),
      },
    ]);
    setNewComment('');
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: TaskCard = {
      id: `task-${Date.now()}`,
      code: `TASK-${300 + tasks.length + 1}`,
      title: newTaskTitle.trim(),
      status: 'In Progress',
      category: 'Loop Live Sync',
      assignee: 'Collaborator',
      priority: 'Medium',
      dueDate: 'Scheduled',
    };

    setTasks(prev => [newTask, ...prev]);
    setNewTaskTitle('');
    setIsAddingTask(false);
  };

  const cycleStatus = (id: string) => {
    setTasks(prev =>
      prev.map(t => {
        if (t.id !== id) return t;
        const cycle: TaskCard['status'][] = ['In Progress', 'In Review', 'Completed', 'Backlog'];
        const nextIdx = (cycle.indexOf(t.status) + 1) % cycle.length;
        return { ...t, status: cycle[nextIdx] };
      })
    );
  };

  const handleCopyLoopCard = () => {
    navigator.clipboard.writeText(
      `[Microsoft Loop Component: Agentic Sound Labs - Pukekohe Stem Notes v3]\nhttps://agentsound.co.nz/loop/pukekohe-stem-v3`
    );
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <section id="tab-loop" className="space-y-10 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#222] pb-6 gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/30 rounded-full px-3.5 py-1 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
            <span className="text-[10px] font-bold tracking-widest uppercase text-blue-400 font-mono">
              Microsoft Loop Workspace
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-2">
            Live Session Co-Authoring & Tracking Cards
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 max-w-2xl">
            Co-author technical notes, sync milestone tracking cards, and collaborate live across remote studios and our Pukekohe physical hub.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {setActiveTab && (
            <button
              onClick={() => {
                setActiveTab('metrics');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center space-x-2 text-xs bg-blue-600/10 hover:bg-blue-600/20 border border-blue-500/30 text-blue-400 px-4 py-2.5 rounded-xl transition"
            >
              <Activity className="w-4 h-4" />
              <span>Live Collaboration Metrics</span>
            </button>
          )}
          <button
            onClick={handleCopyLoopCard}
            className="flex items-center space-x-2 text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200 px-4 py-2.5 rounded-xl transition"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-blue-400" />}
            <span>{copiedLink ? 'Loop Link Copied!' : 'Copy Loop Link'}</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Loop Document (Left) & Sync Tracking Cards (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Live Loop Document Editor & Stem Notes */}
        <div className="lg:col-span-2 glass-card rounded-2xl sm:rounded-3xl p-6 space-y-5">
          {/* Document Header Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center space-x-2 text-xs font-mono text-gray-300">
              <FileText className="w-4 h-4 text-blue-400" />
              <span className="font-semibold text-white">Pukekohe_Stem_Notes_v3.loop</span>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Live Fluid Sync
              </span>
            </div>

            {/* Live Presence Avatars */}
            <div className="flex items-center space-x-2">
              <span className="text-[10px] text-gray-500 hidden sm:inline font-mono">4 Connected:</span>
              <div className="flex -space-x-2">
                <div className="w-7 h-7 rounded-full bg-blue-600 text-[10px] font-bold flex items-center justify-center border-2 border-[#121218] text-white shadow-sm" title="Lead Engineer (Auckland/Pukekohe)">LE</div>
                <div className="w-7 h-7 rounded-full bg-indigo-600 text-[10px] font-bold flex items-center justify-center border-2 border-[#121218] text-white shadow-sm" title="Producer (Wellington)">PR</div>
                <div className="w-7 h-7 rounded-full bg-purple-600 text-[10px] font-bold flex items-center justify-center border-2 border-[#121218] text-white shadow-sm" title="AI Agent 06 (Cloud Liaison)">AI</div>
                <div className="w-7 h-7 rounded-full bg-emerald-600 text-[10px] font-bold flex items-center justify-center border-2 border-[#121218] text-white shadow-sm" title="Guest Artist (Christchurch)">AR</div>
              </div>
            </div>
          </div>

          {/* Document Core Content */}
          <div className="space-y-4 text-xs sm:text-sm text-gray-300 glass-card-subtle p-5 rounded-2xl">
            <div className="flex items-center space-x-2 text-blue-400 font-semibold font-mono text-xs">
              <Sliders className="w-4 h-4" />
              <span>// Active Collaboration: Spatial Dolby Atmos Stem Split</span>
            </div>

            <ul className="list-disc list-inside space-y-2 text-gray-300 text-xs leading-relaxed">
              <li>
                <strong className="text-white">Stem Separation:</strong> Multi-track 24-bit audio processed through reinforcement learning denoiser.
              </li>
              <li>
                <strong className="text-white">Spatial Mapping:</strong> 7.1.4 height channel positioning locked for immersive headphone mix.
              </li>
              <li>
                <strong className="text-white">Funding Milestone:</strong> Creative NZ compliance audit verification scheduled for Friday.
              </li>
            </ul>

            {/* Agentic Sync Callout Box */}
            <div className="p-3.5 bg-blue-500/5 rounded-xl border border-blue-500/20 text-xs text-gray-300 font-mono flex items-start space-x-2.5">
              <Sparkles className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-blue-400 font-bold">Agentic Sync:</span> Automated gain staging and LUFS normalization applied successfully across all channels (-14.1 integrated).
              </div>
            </div>
          </div>

          {/* Live Collaborative Note Thread */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between text-xs text-gray-400 font-medium">
              <span className="flex items-center space-x-1.5">
                <Users className="w-3.5 h-3.5 text-indigo-400" />
                <span>Live Studio Session Notes</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-400">● Synchronized</span>
            </div>

            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
              {collaborativeNotes.map((note, idx) => (
                <div key={idx} className="p-3.5 glass-card-subtle rounded-xl text-xs space-y-1 hover:border-white/15 transition">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className={`w-5 h-5 rounded-full ${note.color} text-[9px] font-bold flex items-center justify-center text-white`}>
                        {note.avatar}
                      </span>
                      <span className="font-semibold text-white">{note.author}</span>
                    </div>
                    <span className="text-[10px] text-gray-500 font-mono">{note.time}</span>
                  </div>
                  <p className="text-gray-300 pl-7 text-xs leading-relaxed">{note.text}</p>
                </div>
              ))}
            </div>

            {/* Input to append note */}
            <form onSubmit={handleAddComment} className="flex items-center space-x-2 pt-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add session co-authoring note or timestamp marker..."
                className="flex-1 bg-[#0A0A0C] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1 transition shadow-md shadow-blue-900/30"
              >
                <Send className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Post</span>
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Sync Tracking Cards (Kanban) */}
        <div className="glass-card rounded-2xl sm:rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-bold text-white text-sm flex items-center space-x-2">
              <Kanban className="w-4 h-4 text-blue-400" />
              <span>Sync Tracking Cards</span>
            </h3>
            <button
              onClick={() => setIsAddingTask(!isAddingTask)}
              className="text-[11px] text-blue-400 hover:text-blue-300 font-medium flex items-center space-x-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Card</span>
            </button>
          </div>

          {/* Quick Add Form */}
          {isAddingTask && (
            <form onSubmit={handleAddTask} className="p-3 glass-card-subtle rounded-xl border-blue-500/40 space-y-2">
              <input
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Card title (e.g., Master Dolby Atmos stem export)..."
                className="w-full bg-[#121218] border border-gray-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                autoFocus
              />
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsAddingTask(false)}
                  className="px-2.5 py-1 rounded text-[10px] text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-[10px] font-bold"
                >
                  Create Card
                </button>
              </div>
            </form>
          )}

          {/* Task Cards List */}
          <div className="space-y-3">
            {tasks.map((task) => {
              const getStatusBadge = (status: TaskCard['status']) => {
                switch (status) {
                  case 'Completed':
                    return {
                      bg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
                      icon: <CheckCircle2 className="w-3 h-3 text-emerald-400" />,
                    };
                  case 'In Review':
                    return {
                      bg: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
                      icon: <Clock className="w-3 h-3 text-amber-400" />,
                    };
                  case 'In Progress':
                    return {
                      bg: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
                      icon: <AlertCircle className="w-3 h-3 text-blue-400" />,
                    };
                  default:
                    return {
                      bg: 'bg-white/5 text-gray-400 border-white/10',
                      icon: <Clock className="w-3 h-3 text-gray-400" />,
                    };
                }
              };

              const badge = getStatusBadge(task.status);

              return (
                <div
                  key={task.id}
                  onClick={() => cycleStatus(task.id)}
                  title="Click to advance card status"
                  className="p-3.5 glass-card-interactive rounded-xl border-white/5 hover:border-blue-500/40 cursor-pointer group"
                >
                  <div className="flex justify-between items-center text-xs mb-1.5">
                    <span className="text-blue-400 font-mono text-[11px] font-semibold">{task.code}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-medium border flex items-center space-x-1 ${badge.bg}`}
                    >
                      {badge.icon}
                      <span>{task.status}</span>
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-white group-hover:text-blue-300 transition">
                    {task.title}
                  </p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/5 text-[10px] text-gray-500">
                    <span className="font-mono">{task.category}</span>
                    <span className="text-gray-400">{task.assignee}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-3 glass-card-subtle rounded-xl text-[10px] text-gray-400 text-center">
            💡 Click any tracking card to cycle its state (In Progress → In Review → Completed).
          </div>
        </div>
      </div>
    </section>
  );
};
