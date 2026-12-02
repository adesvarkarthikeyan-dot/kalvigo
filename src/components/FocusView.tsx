import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Coffee, 
  Brain,
  Zap,
  Volume2,
  VolumeX,
  Target,
  Flame
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../lib/LanguageContext';

// Web Audio API Synthesizer for generating organic ambient noise offline
class AmbientSynth {
  private ctx: AudioContext | null = null;
  private sourceNode: AudioNode | null = null;
  private oscs: OscillatorNode[] = [];
  private gainNode: GainNode | null = null;
  private intervalId: any = null;

  start(type: string) {
    this.stop();

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    try {
      this.ctx = new AudioContextClass();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(0.0, this.ctx.currentTime);
      this.gainNode.connect(this.ctx.destination);
      
      // Smooth fade in
      this.gainNode.gain.linearRampToValueAtTime(0.3, this.ctx.currentTime + 1.0);

      if (type === 'Forest Rain') {
        // Generate high-quality brown noise for heavy gentle downpour rain sound
        const bufferSize = 2 * this.ctx.sampleRate;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 3.5; // Compensate for low amplitude in integration
        }

        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(550, this.ctx.currentTime);

        noiseNode.connect(filter);
        filter.connect(this.gainNode);
        noiseNode.start();
        this.sourceNode = noiseNode;

        // Dynamic random scheduling of tiny high-frequency drops
        const rainChirp = () => {
          if (!this.ctx || !this.gainNode) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1400 + Math.random() * 800, now);
          
          g.gain.setValueAtTime(0.002 + Math.random() * 0.004, now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.04 + Math.random() * 0.04);
          
          osc.connect(g);
          g.connect(this.gainNode);
          osc.start(now);
          osc.stop(now + 0.1);
        };

        this.intervalId = setInterval(() => {
          if (Math.random() > 0.4) {
            rainChirp();
          }
        }, 80);

      } else if (type === 'Library Static') {
        // Deep brown/pink low-frequency hum of a quiet indoor hall
        const bufferSize = 2 * this.ctx.sampleRate;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 1.2;
        }

        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(180, this.ctx.currentTime);

        const hum = this.ctx.createOscillator();
        const humGain = this.ctx.createGain();
        hum.type = 'sine';
        hum.frequency.setValueAtTime(60, this.ctx.currentTime); // Quiet 60Hz wall hum
        humGain.gain.setValueAtTime(0.015, this.ctx.currentTime);

        noiseNode.connect(filter);
        filter.connect(this.gainNode);
        hum.connect(humGain);
        humGain.connect(this.gainNode);

        noiseNode.start();
        hum.start();

        this.sourceNode = noiseNode;
        this.oscs.push(hum);

      } else if (type === 'Monastic Chant') {
        // Meditative multi-voiced harmonic drone
        const freqs = [110, 165, 220, 275]; // A2, E3, A3, C#4 (Warm major chord chord)
        const masterOscGain = this.ctx.createGain();
        masterOscGain.gain.setValueAtTime(0.15, this.ctx.currentTime);
        masterOscGain.connect(this.gainNode);

        freqs.forEach((freq, idx) => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          const oscGain = this.ctx.createGain();

          osc.type = 'triangle'; // triangle gives rich flute-like organ tones
          osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
          osc.detune.setValueAtTime((idx - 1.5) * 8, this.ctx.currentTime); // Chorus feel

          oscGain.gain.setValueAtTime(0.1 / freqs.length, this.ctx.currentTime);

          osc.connect(oscGain);
          oscGain.connect(masterOscGain);
          osc.start();
          this.oscs.push(osc);
        });

        // Add a lowpass sweep filter representing warm resonant acoustic echoes
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(260, this.ctx.currentTime);

        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // Super slow 0.12Hz sweep
        lfoGain.gain.setValueAtTime(80, this.ctx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);
        
        masterOscGain.disconnect(this.gainNode);
        masterOscGain.connect(filter);
        filter.connect(this.gainNode);

        lfo.start();
        this.oscs.push(lfo);

      } else if (type === 'Coffee House') {
        // Low warm air murmur with occasional porcelain clinks
        const bufferSize = 2 * this.ctx.sampleRate;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 1.0;
        }

        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(160, this.ctx.currentTime);

        noiseNode.connect(filter);
        filter.connect(this.gainNode);
        noiseNode.start();
        this.sourceNode = noiseNode;

        // Scheduled glass clinks
        const cupClink = () => {
          if (!this.ctx || !this.gainNode) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(1700 + Math.random() * 900, now);
          
          g.gain.setValueAtTime(0.005 + Math.random() * 0.008, now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.12 + Math.random() * 0.12);
          
          osc.connect(g);
          g.connect(this.gainNode);
          osc.start(now);
          osc.stop(now + 0.4);
        };

        this.intervalId = setInterval(() => {
          if (Math.random() > 0.88) {
            cupClink();
          }
        }, 400);
      } else if (type === 'White Noise') {
        // Pure uncolored white noise buffer for crisp study masking
        const bufferSize = 2 * this.ctx.sampleRate;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = (Math.random() * 2 - 1) * 0.2;
        }
        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = true;
        
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2500, this.ctx.currentTime);

        noiseNode.connect(filter);
        filter.connect(this.gainNode);
        noiseNode.start();
        this.sourceNode = noiseNode;

      } else if (type === 'Pink Noise') {
        // Warm 1/f Pink Noise for deep cognitive concentration
        const bufferSize = 2 * this.ctx.sampleRate;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
          output[i] *= 0.04;
          b6 = white * 0.115926;
        }
        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = true;

        noiseNode.connect(this.gainNode);
        noiseNode.start();
        this.sourceNode = noiseNode;

      } else if (type === 'Ocean Waves') {
        // Swelling & receding sea tide generated with LFO modulated lowpass pink noise
        const bufferSize = 2 * this.ctx.sampleRate;
        const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 2.5;
        }

        const noiseNode = this.ctx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(400, this.ctx.currentTime);

        const lfo = this.ctx.createOscillator();
        const lfoGain = this.ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.setValueAtTime(0.08, this.ctx.currentTime); // 12.5s tidal cycle
        lfoGain.gain.setValueAtTime(320, this.ctx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);

        noiseNode.connect(filter);
        filter.connect(this.gainNode);

        noiseNode.start();
        lfo.start();
        this.sourceNode = noiseNode;
        this.oscs.push(lfo);

      } else if (type === 'Lo-Fi Chill Beats') {
        // Soothing Lo-Fi Seventh Chords (Cmaj7 - Am7 - Dm7 - G7) with vinyl crackle
        const chords = [
          [261.63, 329.63, 392.00, 493.88], // Cmaj7
          [220.00, 261.63, 329.63, 392.00], // Am7
          [146.83, 174.61, 220.00, 261.63], // Dm7
          [196.00, 246.94, 293.66, 349.23]  // G7
        ];
        
        let chordIdx = 0;
        const playLoFiChord = () => {
          if (!this.ctx || !this.gainNode) return;
          const now = this.ctx.currentTime;
          const currentChord = chords[chordIdx % chords.length];
          chordIdx++;

          currentChord.forEach((freq) => {
            if (!this.ctx || !this.gainNode) return;
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            
            g.gain.setValueAtTime(0.0, now);
            g.gain.linearRampToValueAtTime(0.04, now + 0.4);
            g.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

            osc.connect(g);
            g.connect(this.gainNode);
            osc.start(now);
            osc.stop(now + 4.0);
          });
        };

        playLoFiChord();
        this.intervalId = setInterval(() => {
          playLoFiChord();
        }, 4000);
      }
    } catch (e) {
      console.error('Audio synthesizer start error:', e);
    }
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.sourceNode) {
      try {
        (this.sourceNode as any).stop();
      } catch (e) {}
      this.sourceNode = null;
    }
    this.oscs.forEach((osc) => {
      try {
        osc.stop();
      } catch (e) {}
    });
    this.oscs = [];
    if (this.ctx) {
      try {
        this.ctx.close();
      } catch (e) {}
      this.ctx = null;
    }
    this.gainNode = null;
  }
}

export default function FocusView() {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'focus' | 'break'>('focus');
  const [focusDuration, setFocusDuration] = useState(25); // In minutes
  const [breakDuration, setBreakDuration] = useState(5); // In minutes
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [selectedSound, setSelectedSound] = useState<string | null>(null);
  const [focusSubject, setFocusSubject] = useState<string>('Mathematics');
  
  const synthRef = useRef<AmbientSynth | null>(null);

  const subjects = ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'General Studies'];

  // Focus presets for quick setup
  const presets = [
    { label: 'Sprint', focus: 15, break: 3 },
    { label: 'Standard', focus: 25, break: 5 },
    { label: 'Classic', focus: 45, break: 10 },
    { label: 'Deep Work', focus: 60, break: 15 },
  ];

  // Initialize synth ref
  useEffect(() => {
    synthRef.current = new AmbientSynth();
    return () => {
      synthRef.current?.stop();
    };
  }, []);

  // Timer loop
  useEffect(() => {
    let interval: any = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      clearInterval(interval);
      setIsActive(false);
      handleModeSwitch();
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  // Sync synthesizer audio based on selection and mute state
  useEffect(() => {
    if (!synthRef.current) return;
    if (isMuted || !selectedSound) {
      synthRef.current.stop();
    } else {
      synthRef.current.start(selectedSound);
    }
  }, [isMuted, selectedSound]);

  const handleModeSwitch = () => {
    if (mode === 'focus') {
      // Record completed focus session in local storage
      const current = parseInt(localStorage.getItem('nexus_focus_minutes') || '0', 10);
      localStorage.setItem('nexus_focus_minutes', (current + focusDuration).toString());

      // Detailed history for Recharts visualization
      try {
        const historyStr = localStorage.getItem('nexus_focus_history') || '[]';
        const history = JSON.parse(historyStr);
        history.push({
          date: new Date().toISOString(),
          minutes: focusDuration,
          subject: focusSubject || 'General Studies'
        });
        localStorage.setItem('nexus_focus_history', JSON.stringify(history));
      } catch (e) {
        console.error('Error logging focus session history', e);
      }

      setMode('break');
      setTimeLeft(breakDuration * 60);
    } else {
      setMode('focus');
      setTimeLeft(focusDuration * 60);
    }
  };

  const selectPreset = (p: typeof presets[0]) => {
    setIsActive(false);
    setFocusDuration(p.focus);
    setBreakDuration(p.break);
    setMode('focus');
    setTimeLeft(p.focus * 60);
  };

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? focusDuration * 60 : breakDuration * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Circular progress calculation
  const totalTime = mode === 'focus' ? focusDuration * 60 : breakDuration * 60;
  const progress = totalTime > 0 ? ((totalTime - timeLeft) / totalTime) * 100 : 0;
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="h-full flex flex-col items-center justify-center space-y-10 max-w-4xl mx-auto pb-6">
      <div className="text-center space-y-3">
        <h2 className="serif text-5xl font-medium italic">
          {mode === 'focus' ? t('focus') : t('break')}
        </h2>
        <p className="text-natural-tan font-black text-[10px] uppercase tracking-[0.3em]">
          {isActive ? t('timerRunning') : t('timerPaused')}
        </p>
      </div>

      {/* Target Subject Selector */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-[10px] font-bold text-natural-tan uppercase tracking-wider">
          Target Study Subject
        </span>
        <div className="flex flex-wrap justify-center gap-1.5 bg-white p-1.5 rounded-2xl border border-natural-border shadow-xs max-w-lg">
          {subjects.map((sub) => (
            <button
              key={sub}
              onClick={() => setFocusSubject(sub)}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer",
                focusSubject === sub
                  ? "bg-slate-900 text-amber-400 shadow-xs"
                  : "text-natural-tan hover:text-natural-text hover:bg-natural-bg/50"
              )}
            >
              {sub}
            </button>
          ))}
        </div>
      </div>

      {/* Focus Presets Selector */}
      <div className="flex gap-2.5 bg-white p-1.5 rounded-2xl border border-natural-border shadow-sm">
        {presets.map((preset) => (
          <button
            key={preset.label}
            onClick={() => selectPreset(preset)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all",
              focusDuration === preset.focus && breakDuration === preset.break
                ? "bg-natural-sage text-white shadow-sm"
                : "text-natural-tan hover:text-natural-text hover:bg-natural-bg/50"
            )}
          >
            {preset.label} ({preset.focus}m)
          </button>
        ))}
      </div>

      <div className="relative group">
        <div className="absolute inset-0 bg-natural-sage/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
        <svg className="w-[320px] h-[320px] -rotate-90 relative z-10">
          <circle
            cx="160"
            cy="160"
            r="120"
            className="stroke-white fill-none stroke-[12] shadow-inner"
          />
          <motion.circle
            cx="160"
            cy="160"
            r="120"
            className={cn(
              "fill-none stroke-[12] transition-all duration-300",
              mode === 'focus' ? "stroke-natural-sage" : "stroke-natural-tan"
            )}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: Number.isNaN(strokeDashoffset) || strokeDashoffset === undefined ? circumference : strokeDashoffset }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
          <motion.span 
            key={timeLeft}
            initial={{ opacity: 0.8, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-6xl font-bold font-mono tracking-tighter text-natural-text"
          >
            {formatTime(timeLeft)}
          </motion.span>
          <div className="mt-4 flex items-center gap-2 text-natural-tan font-black uppercase text-[10px] tracking-widest">
            <Target className="w-3.5 h-3.5 text-natural-sage" />
            Phase: {mode}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-8 relative z-10">
        <button 
          onClick={resetTimer}
          className="p-5 rounded-[24px] bg-white text-natural-tan hover:bg-natural-bg hover:text-natural-text transition-all transform hover:scale-105 shadow-sm border border-natural-border"
          title="Reset timer"
        >
          <RotateCcw className="w-6 h-6" />
        </button>
        <button 
          onClick={toggleTimer}
          className={cn(
            "w-24 h-24 rounded-full flex items-center justify-center transition-all transform active:scale-95 shadow-xl relative",
            isActive 
              ? "bg-natural-text text-white hover:bg-black" 
              : "bg-natural-sage text-white shadow-natural-sage/30 hover:bg-natural-sage/90"
          )}
          title={isActive ? "Pause timer" : "Start timer"}
        >
          {isActive ? <Pause className="w-10 h-10" /> : <Play className="w-10 h-10 ml-1" />}
        </button>
        <button 
          onClick={() => setIsMuted(!isMuted)}
          disabled={!selectedSound}
          className={cn(
            "p-5 rounded-[24px] transition-all transform hover:scale-105 shadow-sm border disabled:opacity-30 disabled:pointer-events-none",
            isMuted ? "bg-white text-natural-tan border-natural-border" : "bg-natural-sage/15 text-natural-sage border-natural-sage/25 font-bold"
          )}
          title={isMuted ? "Unmute soundscape" : "Mute soundscape"}
        >
          {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
        </button>
      </div>

      <div className="space-y-4 w-full">
        <div className="flex items-center gap-2 justify-center">
          <Flame className="w-4 h-4 text-natural-tan" />
          <span className="text-[10px] font-bold text-natural-tan uppercase tracking-wider">Select Academic Soundscape (Synthesized Live)</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 w-full">
          {[
            { label: 'Lo-Fi Chill Beats', icon: Zap },
            { label: 'Forest Rain', icon: Flame },
            { label: 'White Noise', icon: Brain },
            { label: 'Pink Noise', icon: Target },
            { label: 'Ocean Waves', icon: Coffee },
            { label: 'Library Static', icon: Brain },
            { label: 'Coffee House', icon: Coffee },
            { label: 'Monastic Chant', icon: Target },
          ].map((sound) => {
            const isSelected = selectedSound === sound.label;
            return (
              <button 
                key={sound.label}
                onClick={() => {
                  if (isSelected) {
                    setSelectedSound(null);
                  } else {
                    setSelectedSound(sound.label);
                    setIsMuted(false); // Auto-unmute when selecting a new sound
                  }
                }}
                className={cn(
                  "p-4 rounded-[24px] border transition-all text-center space-y-2 group shadow-sm hover:shadow-md",
                  isSelected 
                    ? "bg-natural-sage/10 border-natural-sage ring-2 ring-natural-sage/20" 
                    : "bg-white border-natural-border hover:border-natural-sage"
                )}
              >
                <sound.icon className={cn(
                  "w-5 h-5 mx-auto transition-colors",
                  isSelected ? "text-natural-sage" : "text-natural-tan group-hover:text-natural-sage"
                )} />
                <p className={cn(
                  "text-[10px] font-black uppercase tracking-[0.15em] transition-colors truncate",
                  isSelected ? "text-natural-sage" : "text-natural-tan group-hover:text-natural-text"
                )}>
                  {sound.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* SESSION LOGGING & HISTORY SECTION */}
      <div className="w-full bg-white border border-natural-border rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-natural-sage" />
            <h3 className="serif text-xl font-bold italic">Completed Focus Sessions Log</h3>
          </div>
          <span className="text-xs text-natural-tan font-bold">
            Total Focus: <strong className="text-natural-text">{parseInt(localStorage.getItem('nexus_focus_minutes') || '0', 10)} mins</strong>
          </span>
        </div>

        {(() => {
          try {
            const historyStr = localStorage.getItem('nexus_focus_history') || '[]';
            const history: Array<{ date: string; minutes: number }> = JSON.parse(historyStr);

            if (history.length === 0) {
              return (
                <p className="text-xs text-natural-tan font-medium py-4 text-center italic">
                  No completed focus sessions yet. Start the Pomodoro timer above to log your deep work!
                </p>
              );
            }

            return (
              <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pt-2">
                {history.slice(-5).reverse().map((session, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-natural-bg/50 border border-natural-border rounded-2xl text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="font-bold text-natural-text">
                        {new Date(session.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <span className="px-3 py-1 bg-natural-sage/10 text-natural-sage font-black text-[10px] uppercase rounded-full">
                      +{session.minutes} Minutes Deep Focus
                    </span>
                  </div>
                ))}
              </div>
            );
          } catch (e) {
            return null;
          }
        })()}
      </div>
    </div>
  );
}
