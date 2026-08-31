import React, { useEffect, useRef, useState } from 'react';
import { audioEngine } from '../utils/audioSynth';

export type FrequencyColorTheme = 'cyan-blue' | 'emerald' | 'violet' | 'fire';

interface AudioFrequencyVisualizerProps {
  isAudioPlaying: boolean;
  barCount?: number;
  height?: number;
  showLabels?: boolean;
  showPeaks?: boolean;
  colorTheme?: FrequencyColorTheme;
  className?: string;
  mirrored?: boolean;
}

export const AudioFrequencyVisualizer: React.FC<AudioFrequencyVisualizerProps> = ({
  isAudioPlaying,
  barCount = 28,
  height = 36,
  showLabels = false,
  showPeaks = true,
  colorTheme = 'cyan-blue',
  className = '',
  mirrored = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const peaksRef = useRef<number[]>(new Array(barCount).fill(0));
  const peakHoldRef = useRef<number[]>(new Array(barCount).fill(0));
  const smoothedBarsRef = useRef<number[]>(new Array(barCount).fill(0));
  const idlePhaseRef = useRef<number>(0);
  const [activeFrequencyStats, setActiveFrequencyStats] = useState<{
    peakDb: number;
    subEnergy: number;
    midEnergy: number;
    highEnergy: number;
  }>({ peakDb: -60, subEnergy: 0, midEnergy: 0, highEnergy: 0 });

  useEffect(() => {
    // Reset arrays if barCount changes
    peaksRef.current = new Array(barCount).fill(0);
    peakHoldRef.current = new Array(barCount).fill(0);
    smoothedBarsRef.current = new Array(barCount).fill(0);
  }, [barCount]);

  useEffect(() => {
    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high-DPI crispness
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const displayWidth = rect.width || canvas.width || 200;
    const displayHeight = height;

    canvas.width = displayWidth * dpr;
    canvas.height = displayHeight * dpr;
    ctx.scale(dpr, dpr);

    let statUpdateCounter = 0;

    const render = () => {
      const width = displayWidth;
      const h = displayHeight;
      ctx.clearRect(0, 0, width, h);

      const analyser = audioEngine.getAnalyser();
      const peaks = peaksRef.current;
      const peakHolds = peakHoldRef.current;
      const smoothed = smoothedBarsRef.current;

      const spacing = 2;
      const totalSpacing = spacing * (barCount - 1);
      const barWidth = Math.max(2, (width - totalSpacing) / barCount);

      if (isAudioPlaying && analyser) {
        const bufferLength = analyser.frequencyBinCount; // 128 bins with fftSize 256
        const dataArray = new Uint8Array(bufferLength);
        analyser.getByteFrequencyData(dataArray);

        // Group frequency bins logarithmically/perceptually across our barCount
        let sumSub = 0;
        let sumMid = 0;
        let sumHigh = 0;
        let maxSample = 0;

        for (let i = 0; i < barCount; i++) {
          // Logarithmic bin distribution focusing on musically relevant spectrum (40Hz - 16kHz)
          const startBin = Math.floor(Math.pow(i / barCount, 1.6) * (bufferLength - 4));
          const endBin = Math.max(startBin + 1, Math.floor(Math.pow((i + 1) / barCount, 1.6) * bufferLength));
          
          let binSum = 0;
          let count = 0;
          for (let b = startBin; b < endBin && b < bufferLength; b++) {
            binSum += dataArray[b];
            count++;
          }
          const rawVal = count > 0 ? binSum / count : 0;
          maxSample = Math.max(maxSample, rawVal);

          // Energy grouping for telemetry
          if (i < barCount * 0.25) sumSub += rawVal;
          else if (i < barCount * 0.7) sumMid += rawVal;
          else sumHigh += rawVal;

          // Normalized 0 to 1 with slight boost for higher frequencies
          const boost = 1 + (i / barCount) * 0.5;
          const target = Math.min(1, (rawVal / 255) * boost);

          // Smoothing with fast rise, smooth fall
          if (target > smoothed[i]) {
            smoothed[i] = target;
          } else {
            smoothed[i] = smoothed[i] * 0.85 + target * 0.15;
          }

          // Peak hold logic with gravity
          if (smoothed[i] >= peaks[i]) {
            peaks[i] = smoothed[i];
            peakHolds[i] = 12; // hold for 12 frames
          } else {
            if (peakHolds[i] > 0) {
              peakHolds[i]--;
            } else {
              peaks[i] = Math.max(0, peaks[i] - 0.025); // gravity fall
            }
          }
        }

        // Throttle React state update for stats to ~10fps
        statUpdateCounter++;
        if (statUpdateCounter % 6 === 0) {
          const peakDb = maxSample > 0 ? Math.round(20 * Math.log10(maxSample / 255)) : -60;
          setActiveFrequencyStats({
            peakDb: Math.max(-60, peakDb),
            subEnergy: Math.round((sumSub / (barCount * 0.25 * 255)) * 100),
            midEnergy: Math.round((sumMid / (barCount * 0.45 * 255)) * 100),
            highEnergy: Math.round((sumHigh / (barCount * 0.3 * 255)) * 100),
          });
        }
      } else {
        // Idle animation: gentle ambient wave
        idlePhaseRef.current += 0.04;
        const phase = idlePhaseRef.current;

        for (let i = 0; i < barCount; i++) {
          const idleWave = Math.sin(phase + (i * 0.25)) * 0.12 + 0.15;
          smoothed[i] = smoothed[i] * 0.9 + idleWave * 0.1;
          peaks[i] = Math.max(smoothed[i], peaks[i] * 0.95);
        }

        if (statUpdateCounter % 12 === 0) {
          setActiveFrequencyStats({
            peakDb: -60,
            subEnergy: 0,
            midEnergy: 0,
            highEnergy: 0,
          });
        }
      }

      // Draw Bars
      for (let i = 0; i < barCount; i++) {
        const x = i * (barWidth + spacing);
        const normVal = Math.max(0.04, smoothed[i]);
        const barHeight = Math.max(2, normVal * (h - 4));
        const y = mirrored ? (h - barHeight) / 2 : h - barHeight;

        // Dynamic theme gradient
        const grad = ctx.createLinearGradient(0, h, 0, 0);
        if (colorTheme === 'cyan-blue') {
          grad.addColorStop(0, isAudioPlaying ? '#1E3A8A' : '#1F2937'); // deep blue / slate
          grad.addColorStop(0.5, isAudioPlaying ? '#3B82F6' : '#374151'); // electric blue
          grad.addColorStop(1, isAudioPlaying ? '#00F0FF' : '#4B5563'); // neon cyan
        } else if (colorTheme === 'emerald') {
          grad.addColorStop(0, isAudioPlaying ? '#064E3B' : '#1F2937');
          grad.addColorStop(0.6, isAudioPlaying ? '#10B981' : '#374151');
          grad.addColorStop(1, isAudioPlaying ? '#34D399' : '#4B5563');
        } else if (colorTheme === 'violet') {
          grad.addColorStop(0, isAudioPlaying ? '#312E81' : '#1F2937');
          grad.addColorStop(0.5, isAudioPlaying ? '#8B5CF6' : '#374151');
          grad.addColorStop(1, isAudioPlaying ? '#C084FC' : '#4B5563');
        } else {
          grad.addColorStop(0, isAudioPlaying ? '#991B1B' : '#1F2937');
          grad.addColorStop(0.6, isAudioPlaying ? '#F59E0B' : '#374151');
          grad.addColorStop(1, isAudioPlaying ? '#FDE047' : '#4B5563');
        }

        ctx.fillStyle = grad;

        // Draw rounded top bar
        const radius = Math.min(barWidth / 2, 2);
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(x, y, barWidth, barHeight, [radius, radius, 0, 0]);
        } else {
          ctx.rect(x, y, barWidth, barHeight);
        }
        ctx.fill();

        // Draw Peak hold pip
        if (showPeaks && peaks[i] > 0.05) {
          const peakY = mirrored
            ? (h - peaks[i] * (h - 4)) / 2
            : h - (peaks[i] * (h - 4)) - 2;
          
          ctx.fillStyle = isAudioPlaying ? '#FFFFFF' : '#6B7280';
          if (isAudioPlaying) {
            ctx.shadowColor = '#00F0FF';
            ctx.shadowBlur = 4;
          }
          ctx.fillRect(x, Math.max(0, peakY), barWidth, 1.5);
          ctx.shadowBlur = 0; // reset
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isAudioPlaying, barCount, height, colorTheme, showPeaks, mirrored]);

  return (
    <div className={`flex flex-col space-y-1.5 ${className}`}>
      {/* Visualizer Canvas Bar Display */}
      <div className="relative w-full overflow-hidden rounded-lg bg-[#070709] border border-white/5 p-1 shadow-inner">
        <canvas
          ref={canvasRef}
          className="w-full block"
          style={{ height: `${height}px` }}
        />
        {/* Subtle grid line overlay */}
        <div className="absolute inset-0 pointer-events-none border-b border-white/[0.04]"></div>
      </div>

      {/* Optional Frequency Band Scale Labels */}
      {showLabels && (
        <div className="flex items-center justify-between text-[8px] font-mono text-gray-500 px-0.5 select-none">
          <span>40Hz</span>
          <span>160Hz</span>
          <span>1kHz</span>
          <span>4kHz</span>
          <span>16kHz</span>
        </div>
      )}

      {/* Optional Telemetry Mini-pill bar if in detailed view */}
      {showLabels && isAudioPlaying && (
        <div className="flex items-center justify-between text-[9px] font-mono pt-1 text-gray-400 border-t border-white/5">
          <span className="flex items-center space-x-1">
            <span className="text-blue-400 font-bold">SUB</span>
            <span>{activeFrequencyStats.subEnergy}%</span>
          </span>
          <span className="flex items-center space-x-1">
            <span className="text-purple-400 font-bold">MID</span>
            <span>{activeFrequencyStats.midEnergy}%</span>
          </span>
          <span className="flex items-center space-x-1">
            <span className="text-cyan-400 font-bold">HIGH</span>
            <span>{activeFrequencyStats.highEnergy}%</span>
          </span>
          <span className="flex items-center space-x-1">
            <span className="text-emerald-400 font-bold">PEAK</span>
            <span>{activeFrequencyStats.peakDb} dB</span>
          </span>
        </div>
      )}
    </div>
  );
};
