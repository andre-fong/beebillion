import { GiftRarity } from '../data/gifts';
import { TierId } from '../data/tiers';

/**
 * Web Audio API procedural sound engine replicating every audio cue audited
 * from the real krillion.io recordings plus gift-chest reveal cues.
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private muted = false;

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.42, this.ctx.currentTime, 0.02);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public unlock(): void {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : 0.42;
        this.masterGain.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
    } catch {
      // Safe no-op in unsupported environments
    }
  }

  private getNodes(): { ctx: AudioContext; out: GainNode } | null {
    if (this.muted) return null;
    this.unlock();
    if (!this.ctx || !this.masterGain) return null;
    return { ctx: this.ctx, out: this.masterGain };
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.25,
    startOffset = 0,
    endFreq?: number,
    attack = 0.012,
    hold = 0
  ): void {
    const nodes = this.getNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const now = ctx.currentTime + startOffset;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    const atkEnd = now + Math.min(attack, duration * 0.4);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, atkEnd);
    if (hold > 0) {
      const holdEnd = Math.min(now + duration * 0.85, atkEnd + hold);
      gain.gain.setValueAtTime(volume, holdEnd);
    }
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private playSplashNoise(
    duration = 0.35,
    volume = 0.16,
    filterFreqStart = 900,
    filterFreqEnd = 220,
    q = 1.4,
    attack = 0.03,
    startOffset = 0,
    hold = 0
  ): void {
    const nodes = this.getNodes();
    if (!nodes) return;
    const { ctx, out } = nodes;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = q;
    const now = ctx.currentTime + startOffset;
    filter.frequency.setValueAtTime(filterFreqStart, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(80, filterFreqEnd), now + duration);

    const atkEnd = now + Math.min(attack, duration * 0.4);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, atkEnd);
    if (hold > 0) {
      const holdEnd = Math.min(now + duration * 0.85, atkEnd + hold);
      gain.gain.setValueAtTime(volume, holdEnd);
    }
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    noise.start(now);
    noise.stop(now + duration + 0.02);
  }

  private playDescentCue(): void {
    // Deep, dragging bass drum + warm cymbal wash + crisp separated G5 -> C5 triangle tones
    this.playTone(62, 0.95, 'sine', 0.34, 0, 36, 0.006, 0.06);
    this.playTone(105, 1.05, 'sine', 0.56, 0, 44, 0.005, 0.06);
    this.playSplashNoise(0.32, 0.2, 2400, 700, 0.65, 0.004, 0, 0.04);
    this.playTone(783.99, 0.22, 'triangle', 0.21, 0, undefined, 0.005);
    this.playTone(523.25, 0.44, 'triangle', 0.24, 0.215, undefined, 0.005);
  }

  public playBeginDescent(): void {
    this.playDescentCue();
  }

  public playDescendClick(): void {
    this.playDescentCue();
  }

  public playPreviewTick(secondsLeft: number): void {
    const freq = secondsLeft === 1 ? 660 : 520;
    this.playTone(freq, 0.07, 'sine', 0.11, 0);
  }

  public playTimerTick(_secondsLeft: number): void {
    // Verified against reference/krillion-no-answer-and-running-out-of-time.mp4:
    // crisp double sonar ping (identical A5 = 880Hz pure sine notes, quiet echo second hit)
    this.playTone(880, 0.08, 'sine', 0.28, 0, undefined, 0.003);
    this.playTone(880, 0.065, 'sine', 0.12, 0.125, undefined, 0.003);
  }

  public playRejectEcho(): void {
    // Low muted double-thud heard on "no echo. try again"
    this.playTone(145, 0.11, 'triangle', 0.32, 0, 102);
    this.playTone(118, 0.14, 'triangle', 0.28, 0.11, 82);
  }

  public playAutocorrectPrompt(): void {
    // Soft questioning double-blip matching krillion typo confirmation
    this.playTone(659.25, 0.08, 'sine', 0.18, 0);
    this.playTone(880, 0.11, 'sine', 0.16, 0.07);
  }

  public playSubmitDrop(): void {
    // Verified against reference/krillion-{deep-cut,schooler,plankton,rare}.mp4:
    // crisp 1150Hz sine confirm ping -> 1150Hz bell + deep 300->158Hz sine plunge + water rush
    this.playTone(1150, 0.095, 'sine', 0.22, 0, undefined, 0.003);
    this.playTone(1150, 0.38, 'sine', 0.24, 0.065, undefined, 0.004);
    this.playTone(300, 0.5, 'sine', 0.32, 0.065, 158, 0.005);
    this.playSplashNoise(0.28, 0.12, 2400, 600, 1.2, 0.025, 0.065);
  }

  public playThresholdCross(_tierIndex: number): void {
    // Verified against reference/krillion-deep-cut.mp4 (all 5 crossings identical):
    // crisp upward triangle bubble-pop chirp ~720Hz -> 1380Hz over 65ms
    this.playTone(720, 0.065, 'triangle', 0.23, 0, 1380, 0.004);
  }

  public playTierReveal(tier: TierId): void {
    switch (tier) {
      case 'miss':
        this.playTone(220, 0.24, 'triangle', 0.24, 0, 120);
        this.playTone(165, 0.32, 'sine', 0.16, 0.12, 95);
        break;
      case 'plankton':
        this.playTone(392, 0.18, 'triangle', 0.22, 0);
        break;
      case 'tooClever':
        this.playTone(440, 0.14, 'triangle', 0.22, 0);
        this.playTone(493.88, 0.2, 'sine', 0.2, 0.09);
        break;
      case 'schooler':
        this.playTone(523.25, 0.16, 'sine', 0.24, 0);
        this.playTone(659.25, 0.28, 'sine', 0.24, 0.1);
        break;
      case 'rare':
        this.playTone(523.25, 0.16, 'triangle', 0.22, 0);
        this.playTone(659.25, 0.18, 'sine', 0.24, 0.08);
        this.playTone(783.99, 0.38, 'sine', 0.26, 0.16);
        break;
      case 'deepCut':
        this.playTone(392, 0.42, 'sine', 0.18, 0);
        this.playTone(587.33, 0.42, 'triangle', 0.18, 0.07);
        this.playTone(739.99, 0.45, 'sine', 0.2, 0.14);
        this.playTone(987.77, 0.62, 'sine', 0.22, 0.21);
        break;
      case 'beebillion': {
        // Golden ascending harp/bell fanfare
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
        notes.forEach((n, i) => {
          this.playTone(n, 0.55 + i * 0.08, i % 2 === 0 ? 'sine' : 'triangle', 0.2, i * 0.065);
        });
        this.playTone(261.63, 0.9, 'sine', 0.18, 0);
        break;
      }
    }
  }

  public playInWorldChestPop(): void {
    // Subtle crystalline chime when side chest pops open with white glow
    this.playTone(880, 0.22, 'sine', 0.16, 0);
    this.playTone(1174.66, 0.28, 'sine', 0.14, 0.06);
    this.playTone(1760, 0.35, 'sine', 0.08, 0.12);
  }

  public playChestCrack(crackNumber: 1 | 2 | 3): void {
    const pitches = { 1: 440, 2: 554.37, 3: 659.25 };
    const base = pitches[crackNumber];
    this.playSplashNoise(0.11, 0.12 + crackNumber * 0.03, 1100 + crackNumber * 280, 420);
    this.playTone(180 + crackNumber * 35, 0.12, 'triangle', 0.14 + crackNumber * 0.03, 0, 90);
    this.playTone(base, 0.24, 'sine', 0.11 + crackNumber * 0.03, 0.02, base * 1.08);
    this.playTone(base * 1.5, 0.22, 'sine', 0.06 + crackNumber * 0.02, 0.04);
  }

  public playChestReveal(rarity: GiftRarity): void {
    if (rarity === 'rare') {
      this.playTone(440, 0.28, 'triangle', 0.2, 0, 587.33);
      this.playTone(659.25, 0.36, 'sine', 0.24, 0.2);
      this.playTone(880, 0.55, 'sine', 0.25, 0.34);
    } else if (rarity === 'epic') {
      this.playTone(392, 0.35, 'triangle', 0.2, 0, 523.25);
      this.playTone(587.33, 0.4, 'sine', 0.22, 0.18);
      this.playTone(783.99, 0.48, 'triangle', 0.22, 0.3);
      this.playTone(1174.66, 0.65, 'sine', 0.22, 0.42);
    } else {
      const fanfare = [392, 523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
      fanfare.forEach((n, i) => {
        this.playTone(n, 0.65, 'sine', 0.18, i * 0.08);
      });
    }
  }

  public playSurfaceAscent(): void {
    this.playSplashNoise(1.2, 0.14, 220, 1400);
    this.playTone(220, 1.0, 'sine', 0.15, 0, 660);
    this.playTone(330, 0.9, 'triangle', 0.1, 0.1, 880);
  }

  public playEndFanfare(): void {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((n, i) => {
      this.playTone(n, 0.85, i === 0 ? 'triangle' : 'sine', 0.18, i * 0.07);
    });
  }
}

export const soundEngine = new SoundEngine();
