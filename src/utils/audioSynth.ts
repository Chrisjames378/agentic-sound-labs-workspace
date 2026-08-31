// Browser-safe Web Audio API generative synthesizer simulation for Agentic Sound Labs

class AgenticAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private activeNodes: (OscillatorNode | AudioNode)[] = [];
  private stepInterval: number | null = null;
  private currentMode: 'ambient' | 'harmonic' | 'atmos' = 'ambient';
  private volume: number = 0.3;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.82;
      
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public getAnalyser(): AnalyserNode | null {
    return this.analyser;
  }

  public getAudioContext(): AudioContext | null {
    return this.ctx;
  }

  public getCurrentMode(): 'ambient' | 'harmonic' | 'atmos' {
    return this.currentMode;
  }

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  public setMode(mode: 'ambient' | 'harmonic' | 'atmos') {
    this.currentMode = mode;
    if (this.isPlaying) {
      this.startSimulation(mode);
    }
  }

  public startSimulation(mode: 'ambient' | 'harmonic' | 'atmos' = 'ambient') {
    this.currentMode = mode;
    this.initContext();
    if (!this.ctx || !this.masterGain) return;
    this.stopSimulation();

    this.isPlaying = true;
    const now = this.ctx.currentTime;

    // Harmonic scale frequencies (F# minor dorian / modern cinematic drone)
    const scale = [185.00, 220.00, 246.94, 277.18, 329.63, 370.00, 440.00, 493.88]; // F#3, A3, B3, C#4, E4, F#4, A4, B4
    const rootFreq = 92.50; // F#2 root bass

    // 1. Sub Bass Drone (The Harmonic Strategist)
    const bassOsc = this.ctx.createOscillator();
    bassOsc.type = 'triangle';
    bassOsc.frequency.setValueAtTime(rootFreq, now);

    const bassFilter = this.ctx.createBiquadFilter();
    bassFilter.type = 'lowpass';
    bassFilter.frequency.setValueAtTime(180, now);

    const bassGain = this.ctx.createGain();
    bassGain.gain.setValueAtTime(0.001, now);
    bassGain.gain.exponentialRampToValueAtTime(0.35, now + 1.5);

    bassOsc.connect(bassFilter);
    bassFilter.connect(bassGain);
    bassGain.connect(this.masterGain);
    bassOsc.start(now);
    this.activeNodes.push(bassOsc, bassGain);

    // 2. Stereo Atmos Panner / Pad (The Sound Designer)
    const padOsc = this.ctx.createOscillator();
    padOsc.type = 'sawtooth';
    padOsc.frequency.setValueAtTime(277.18, now); // C#4

    const padFilter = this.ctx.createBiquadFilter();
    padFilter.type = 'bandpass';
    padFilter.frequency.setValueAtTime(mode === 'atmos' ? 750 : 500, now);
    padFilter.Q.setValueAtTime(3.0, now);

    const padGain = this.ctx.createGain();
    padGain.gain.setValueAtTime(0.001, now);
    padGain.gain.exponentialRampToValueAtTime(0.15, now + 2);

    padOsc.connect(padFilter);
    padFilter.connect(padGain);
    padGain.connect(this.masterGain);
    padOsc.start(now);
    this.activeNodes.push(padOsc, padGain);

    // 3. Arpeggiator (The MIDI Reinforcement Agent)
    let noteIdx = 0;
    const playArpNote = () => {
      if (!this.isPlaying || !this.ctx || !this.masterGain) return;
      const t = this.ctx.currentTime;
      const freq = scale[noteIdx % scale.length];
      noteIdx = (noteIdx + (mode === 'harmonic' ? 1 : 2)) % scale.length;

      const noteOsc = this.ctx.createOscillator();
      noteOsc.type = 'sine';
      noteOsc.frequency.setValueAtTime(freq, t);

      const noteGain = this.ctx.createGain();
      noteGain.gain.setValueAtTime(0.001, t);
      noteGain.gain.exponentialRampToValueAtTime(0.2, t + 0.05);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);

      // Stereo pan simulation
      if (this.ctx.createStereoPanner) {
        const panner = this.ctx.createStereoPanner();
        panner.pan.setValueAtTime((Math.sin(t * 2) * 0.8), t);
        noteOsc.connect(noteGain);
        noteGain.connect(panner);
        panner.connect(this.masterGain);
      } else {
        noteOsc.connect(noteGain);
        noteGain.connect(this.masterGain);
      }

      noteOsc.start(t);
      noteOsc.stop(t + 0.55);
    };

    const intervalTime = mode === 'harmonic' ? 240 : 380;
    this.stepInterval = window.setInterval(playArpNote, intervalTime);
  }

  public stopSimulation() {
    this.isPlaying = false;
    if (this.stepInterval !== null) {
      clearInterval(this.stepInterval);
      this.stepInterval = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    }
    setTimeout(() => {
      this.activeNodes.forEach(node => {
        try {
          if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
            (node as OscillatorNode).stop();
          }
          node.disconnect();
        } catch {
          // ignore cleanup errors
        }
      });
      this.activeNodes = [];
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      }
    }, 450);
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const audioEngine = new AgenticAudioEngine();
