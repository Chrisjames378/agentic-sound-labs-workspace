import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles, Sliders, ChevronUp, ChevronDown, Activity, Music } from 'lucide-react';
import { audioEngine } from '../utils/audioSynth';
import { AudioFrequencyVisualizer, FrequencyColorTheme } from './AudioFrequencyVisualizer';

interface AudioEngineBarProps {
  isAudioPlaying: boolean;
  toggleAudio: () => void;
}

export const AudioEngineBar: React.FC<AudioEngineBarProps> = ({
  isAudioPlaying,
  toggleAudio,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [currentMode, setCurrentMode] = useState<'ambient' | 'harmonic' | 'atmos'>('ambient');
  const [colorTheme, setColorTheme] = useState<FrequencyColorTheme>('cyan-blue');
  const [volume, setVolume] = useState<number>(0.3);

  const handleModeChange = (mode: 'ambient' | 'harmonic' | 'atmos') => {
    setCurrentMode(mode);
    audioEngine.setMode(mode);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    audioEngine.setVolume(val);
  };

  return (
    <div
      id="audio-engine-bar"
      className={`fixed bottom-4 right-4 sm:right-6 z-40 glass-card transition-all duration-300 shadow-2xl rounded-2xl ${
        isExpanded ? 'w-[360px] sm:w-[420px] p-5 border-blue-500/30' : 'w-[320px] sm:w-[360px] p-3 sm:p-4'
      }`}
    >
      {/* Top / Main Controls Bar */}
      <div className="flex items-center space-x-3">
        {/* Play/Mute Trigger */}
        <button
          id="audio-toggle-button"
          onClick={toggleAudio}
          className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
            isAudioPlaying
              ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/25 animate-pulse'
              : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/40'
          }`}
          title={isAudioPlaying ? 'Mute generative engine' : 'Play generative Web Audio engine'}
        >
          {isAudioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Visualizer & Header */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center space-x-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping"></span>
              <span className="font-mono text-[10px] uppercase font-bold text-gray-300 truncate">
                {isAudioPlaying ? `MAS Synth (${currentMode})` : 'Web Audio Synth'}
              </span>
            </div>
            <span className="text-[9px] font-mono text-blue-400">
              {isAudioPlaying ? 'FFT Real-Time' : 'Standby'}
            </span>
          </div>

          {/* Real-time Frequency Data Bars Visualizer */}
          <AudioFrequencyVisualizer
            isAudioPlaying={isAudioPlaying}
            barCount={isExpanded ? 36 : 24}
            height={isExpanded ? 48 : 28}
            showLabels={isExpanded}
            showPeaks={true}
            colorTheme={colorTheme}
          />
        </div>

        {/* Expand / Minimize Toggle */}
        <button
          id="audio-expand-toggle"
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-8 h-8 rounded-lg glass-pill flex items-center justify-center text-gray-400 hover:text-white transition flex-shrink-0"
          title={isExpanded ? 'Minimize visualizer deck' : 'Expand DSP spectrum deck'}
        >
          {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
        </button>
      </div>

      {/* Expanded Studio DSP & Spectrum Deck */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-white/10 space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-200">
          {/* Mode Selector */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
              <span className="flex items-center space-x-1">
                <Music className="w-3 h-3 text-blue-400" />
                <span>Agentic Preset</span>
              </span>
              <span className="text-gray-500 uppercase">{currentMode}</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'ambient', label: 'Ambient Drone' },
                  { id: 'harmonic', label: 'Dorian Arp' },
                  { id: 'atmos', label: 'Dolby 7.1' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => handleModeChange(m.id)}
                  className={`py-1.5 px-2 rounded-lg text-[10px] font-mono transition border ${
                    currentMode === m.id
                      ? 'bg-blue-600/30 border-blue-500 text-white font-bold'
                      : 'bg-white/5 border-white/5 text-gray-400 hover:text-gray-200 hover:bg-white/10'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Theme & Volume Row */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            {/* Color Theme Selector */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono text-gray-400 block">Color Theme</span>
              <div className="flex items-center space-x-1.5">
                {(
                  [
                    { id: 'cyan-blue', bg: 'bg-blue-500' },
                    { id: 'emerald', bg: 'bg-emerald-500' },
                    { id: 'violet', bg: 'bg-purple-500' },
                    { id: 'fire', bg: 'bg-amber-500' },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setColorTheme(t.id)}
                    className={`w-5 h-5 rounded-full ${t.bg} transition-all ${
                      colorTheme === t.id ? 'ring-2 ring-white scale-110' : 'opacity-60 hover:opacity-100'
                    }`}
                    title={`${t.id} palette`}
                  />
                ))}
              </div>
            </div>

            {/* Master Volume */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
                <span className="flex items-center space-x-1">
                  <Sliders className="w-2.5 h-2.5 text-blue-400" />
                  <span>Volume</span>
                </span>
                <span>{Math.round(volume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolumeChange}
                className="w-full h-1.5 bg-[#0A0A0C] rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
            </div>
          </div>

          {/* Telemetry info footer */}
          <div className="p-2.5 rounded-xl bg-[#070709] border border-white/5 flex items-center justify-between text-[9px] font-mono text-gray-400">
            <span className="flex items-center space-x-1.5">
              <Activity className="w-3 h-3 text-emerald-400" />
              <span>Web Audio API FFT Engine</span>
            </span>
            <span className="text-gray-500">256 FFT / 44.1kHz</span>
          </div>
        </div>
      )}
    </div>
  );
};
