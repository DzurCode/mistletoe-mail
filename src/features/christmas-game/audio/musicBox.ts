// Soft music-box synthesis of "Jingle Bells" using the Web Audio API (zero audio files)

interface MelodyNote {
  freq: number | null; // null = rest
  beats: number;
}

// Note frequencies in Hz (C5–G5 range for a delicate music-box timbre)
const N = {
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  G4: 392.0,
} as const;

// Classic "Jingle Bells" chorus in 4/4
const JINGLE_BELLS_MELODY: readonly MelodyNote[] = [
  // Jin-gle bells, jin-gle bells
  { freq: N.E5, beats: 1 },
  { freq: N.E5, beats: 1 },
  { freq: N.E5, beats: 2 },
  { freq: N.E5, beats: 1 },
  { freq: N.E5, beats: 1 },
  { freq: N.E5, beats: 2 },
  // Jin-gle all the way
  { freq: N.E5, beats: 1 },
  { freq: N.G5, beats: 1 },
  { freq: N.C5, beats: 1.5 },
  { freq: N.D5, beats: 0.5 },
  { freq: N.E5, beats: 3 },
  { freq: null, beats: 1 },
  // Oh what fun it is to ride
  { freq: N.F5, beats: 1 },
  { freq: N.F5, beats: 1 },
  { freq: N.F5, beats: 1.5 },
  { freq: N.F5, beats: 0.5 },
  { freq: N.F5, beats: 1 },
  { freq: N.E5, beats: 1 },
  { freq: N.E5, beats: 1 },
  { freq: N.E5, beats: 0.5 },
  { freq: N.E5, beats: 0.5 },
  // In a one-horse o-pen sleigh
  { freq: N.E5, beats: 1 },
  { freq: N.D5, beats: 1 },
  { freq: N.D5, beats: 1 },
  { freq: N.E5, beats: 1 },
  { freq: N.D5, beats: 2 },
  { freq: N.G5, beats: 2 },
  // Jin-gle bells, jin-gle bells
  { freq: N.E5, beats: 1 },
  { freq: N.E5, beats: 1 },
  { freq: N.E5, beats: 2 },
  { freq: N.E5, beats: 1 },
  { freq: N.E5, beats: 1 },
  { freq: N.E5, beats: 2 },
  // Jin-gle all the way
  { freq: N.E5, beats: 1 },
  { freq: N.G5, beats: 1 },
  { freq: N.C5, beats: 1.5 },
  { freq: N.D5, beats: 0.5 },
  { freq: N.E5, beats: 3 },
  { freq: null, beats: 1 },
  // Oh what fun it is to ride
  { freq: N.F5, beats: 1 },
  { freq: N.F5, beats: 1 },
  { freq: N.F5, beats: 1.5 },
  { freq: N.F5, beats: 0.5 },
  { freq: N.F5, beats: 1 },
  { freq: N.E5, beats: 1 },
  { freq: N.E5, beats: 1 },
  { freq: N.E5, beats: 0.5 },
  { freq: N.E5, beats: 0.5 },
  // In a one-horse o-pen sleigh!
  { freq: N.G5, beats: 1 },
  { freq: N.G5, beats: 1 },
  { freq: N.F5, beats: 1 },
  { freq: N.D5, beats: 1 },
  { freq: N.C5, beats: 3 },
  { freq: N.G4, beats: 1 },
];

const TEMPO_BPM = 132;
const SECONDS_PER_BEAT = 60 / TEMPO_BPM;
const SCHEDULE_AHEAD_SECONDS = 0.25;
const LOOKAHEAD_MS = 80;
const MASTER_VOLUME = 0.18;

export class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private schedulerId: number | null = null;
  private nextNoteTime = 0;
  private currentStep = 0;
  private isPlaying = false;
  private isMuted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") {
      return null;
    }

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) {
        return null;
      }
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : MASTER_VOLUME;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private playMusicBoxTone(freq: number, startTime: number, duration: number) {
    if (!this.ctx || !this.masterGain) {
      return;
    }

    const decay = Math.max(0.32, Math.min(duration * 1.15, 0.95));

    // Warm sine fundamental
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, startTime);

    gain1.gain.setValueAtTime(0.0001, startTime);
    gain1.gain.linearRampToValueAtTime(0.75, startTime + 0.012);
    gain1.gain.exponentialRampToValueAtTime(0.0008, startTime + decay);

    osc1.connect(gain1);
    gain1.connect(this.masterGain);
    osc1.start(startTime);
    osc1.stop(startTime + decay + 0.03);

    // Subtle music-box tine overtone (2x frequency, quick shimmer decay)
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    gain2.gain.setValueAtTime(0.0001, startTime);
    gain2.gain.linearRampToValueAtTime(0.16, startTime + 0.008);
    gain2.gain.exponentialRampToValueAtTime(0.0005, startTime + decay * 0.45);

    osc2.connect(gain2);
    gain2.connect(this.masterGain);
    osc2.start(startTime);
    osc2.stop(startTime + decay * 0.45 + 0.03);
  }

  private schedule = () => {
    if (!this.ctx || !this.isPlaying) {
      return;
    }

    while (this.nextNoteTime < this.ctx.currentTime + SCHEDULE_AHEAD_SECONDS) {
      const note = JINGLE_BELLS_MELODY[this.currentStep];
      const duration = note.beats * SECONDS_PER_BEAT;

      if (note.freq !== null) {
        this.playMusicBoxTone(note.freq, this.nextNoteTime, duration);
      }

      this.nextNoteTime += duration;
      this.currentStep = (this.currentStep + 1) % JINGLE_BELLS_MELODY.length;
    }
  };

  start() {
    const ctx = this.ensureContext();
    if (!ctx) {
      return;
    }
    if (this.isPlaying) {
      return;
    }

    this.isPlaying = true;
    this.currentStep = 0;
    this.nextNoteTime = ctx.currentTime + 0.06;
    this.schedule();
    this.schedulerId = window.setInterval(this.schedule, LOOKAHEAD_MS);
  }

  setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : MASTER_VOLUME,
        now,
        0.03,
      );
    }
  }

  playPopChime(stepIndex: number) {
    if (this.isMuted) {
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) {
      return;
    }

    const now = ctx.currentTime;

    // Crisp upward "bubble pop" sweep, distinct from the music-box melody
    const baseFreq = 260 + (stepIndex % 4) * 35;
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = "sine";
    popOsc.frequency.setValueAtTime(baseFreq, now);
    popOsc.frequency.exponentialRampToValueAtTime(baseFreq * 2.5, now + 0.065);

    popGain.gain.setValueAtTime(0.001, now);
    popGain.gain.linearRampToValueAtTime(0.85, now + 0.008);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    popOsc.connect(popGain);
    popGain.connect(this.masterGain);
    popOsc.start(now);
    popOsc.stop(now + 0.1);

    // Light high-register sparkle accent
    const sparkleOsc = ctx.createOscillator();
    const sparkleGain = ctx.createGain();
    sparkleOsc.type = "triangle";
    sparkleOsc.frequency.setValueAtTime(1760 + (stepIndex % 3) * 220, now + 0.02);

    sparkleGain.gain.setValueAtTime(0.001, now + 0.02);
    sparkleGain.gain.linearRampToValueAtTime(0.18, now + 0.03);
    sparkleGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.12);

    sparkleOsc.connect(sparkleGain);
    sparkleGain.connect(this.masterGain);
    sparkleOsc.start(now + 0.02);
    sparkleOsc.stop(now + 0.13);
  }

  stop() {
    this.isPlaying = false;
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
