/**
 * Procedural Web Audio synthesizer for Bagong Taon 2027.
 * Zero external audio assets required; muted by default and safe under rapid spam.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = true;
  private voiceEnabled = true;
  private lastPlayedAt: Record<string, number> = {};

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    if (nextMuted) {
      this.stopSpeech();
    } else {
      this.ensureContext();
    }
  }

  public isVoiceEnabled(): boolean {
    return this.voiceEnabled;
  }

  public setVoiceEnabled(nextEnabled: boolean): void {
    this.voiceEnabled = nextEnabled;
    if (!nextEnabled) {
      this.stopSpeech();
    }
  }

  public stopSpeech(): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech synthesis errors on restricted platforms
    }
  }

  public speakCountdown(text: string, urgent = false): void {
    if (!this.voiceEnabled) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      const synth = window.speechSynthesis;
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = urgent ? 1.12 : 1.04;
      utterance.pitch = urgent ? 1.14 : 1.02;
      utterance.volume = 1;
      const voices = synth.getVoices();
      const preferred =
        voices.find((v) => v.lang.toLowerCase().startsWith('en') && v.localService) ??
        voices.find((v) => v.lang.toLowerCase().startsWith('en'));
      if (preferred) {
        utterance.voice = preferred;
      }
      synth.speak(utterance);
    } catch {
      // Speech API optional; fall back silently to countdown pip
    }
  }

  public playCountdownPip(secondsLeft: number): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = secondsLeft <= 3 ? 'square' : 'sine';
    const freq = secondsLeft <= 3 ? 880 : 520;
    osc.frequency.setValueAtTime(freq, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(secondsLeft <= 3 ? 0.12 : 0.08, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (secondsLeft <= 3 ? 0.16 : 0.1));

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  public unlock(): void {
    if (!this.muted) {
      this.ensureContext();
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    if (!this.noiseBuffer && this.ctx) {
      const length = this.ctx.sampleRate * 1.5;
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
    return this.ctx;
  }

  private canPlay(key: string, minIntervalMs: number): boolean {
    if (this.muted) return false;
    const now = performance.now();
    const prev = this.lastPlayedAt[key] ?? 0;
    if (now - prev < minIntervalMs) return false;
    this.lastPlayedAt[key] = now;
    return true;
  }

  public playFuse(): void {
    if (!this.canPlay('fuse', 80)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(3400, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.17);
  }

  public playPiccolo(): void {
    if (!this.canPlay('piccolo', 32)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1900 + Math.random() * 900, now);
    filter.Q.setValueAtTime(1.4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.09);
  }

  public playFiveStar(heavy = false): void {
    const key = heavy ? 'plapla' : 'fivestar';
    if (!this.canPlay(key, heavy ? 90 : 55)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;

    // Low membrane punch
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(heavy ? 110 : 145, now);
    osc.frequency.exponentialRampToValueAtTime(heavy ? 28 : 38, now + (heavy ? 0.42 : 0.24));

    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(heavy ? 0.45 : 0.34, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.45 : 0.26));

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + (heavy ? 0.46 : 0.27));

    // Explosive noise crack
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(heavy ? 1800 : 2400, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + (heavy ? 0.55 : 0.3));

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(heavy ? 0.38 : 0.28, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.56 : 0.32));

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + (heavy ? 0.58 : 0.33));
  }

  public playWhistle(): void {
    if (!this.canPlay('whistle', 65)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    const startFreq = 460 + Math.random() * 140;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 2.55, now + 0.34);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.085, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.39);
  }

  public playAerialBurst(grand = false): void {
    if (!this.canPlay('aerial', 45)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(grand ? 2800 : 2100, now);
    filter.frequency.exponentialRampToValueAtTime(180, now + (grand ? 0.72 : 0.48));

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(grand ? 0.3 : 0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (grand ? 0.75 : 0.5));

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + (grand ? 0.76 : 0.52));
  }

  public playSpinBurst(): void {
    if (!this.canPlay('spin', 110)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.linearRampToValueAtTime(2200, now + 0.14);
    filter.Q.setValueAtTime(3.2, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.23);
  }

  public playFountainJet(): void {
    if (!this.canPlay('fountain', 70)) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const now = ctx.currentTime;
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2400 + Math.random() * 800, now);
    filter.Q.setValueAtTime(1.1, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.13);
  }

  public playMidnightChime(): void {
    if (!this.canPlay('chime', 800)) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    const now = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      const t = now + idx * 0.11;
      osc.frequency.setValueAtTime(freq, t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 1.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 1.08);
    });
  }
}

export const soundEngine = new SoundEngine();
