// Gentle cozy pentatonic lo-fi study BGM synthesizer using Web Audio API.
// Zero external audio files, instant toggle, soft volume so word pronunciation stays clear.

let bgmCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let warmFilter: BiquadFilterNode | null = null;
let stepTimer: number | null = null;
let stepIndex = 0;
let isPlaying = false;

// Cozy C major pentatonic chill progression (Cmaj9 -> Am9 -> Fmaj7 -> G6)
const CHORDS: number[][] = [
  [261.63, 329.63, 392.0, 493.88], // Cmaj7 (C4 E4 G4 B4)
  [220.0, 261.63, 329.63, 392.0], // Am7 (A3 C4 E4 G4)
  [174.61, 220.0, 261.63, 329.63], // Fmaj7 (F3 A3 C4 E4)
  [196.0, 246.94, 293.66, 329.63], // G6 (G3 B3 D4 E4)
];

// Gentle pentatonic bell arpeggio notes across 16 steps
const MELODY_PATTERN: (number | null)[] = [
  523.25, null, 659.25, 587.33,
  523.25, null, 440.0, null,
  392.0, null, 523.25, 659.25,
  587.33, null, 493.88, null,
];

function ensureAudioGraph(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!bgmCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    bgmCtx = new AudioCtx();

    warmFilter = bgmCtx.createBiquadFilter();
    warmFilter.type = 'lowpass';
    warmFilter.frequency.value = 1350;
    warmFilter.Q.value = 0.7;

    masterGain = bgmCtx.createGain();
    masterGain.gain.value = 0.0001;

    warmFilter.connect(masterGain);
    masterGain.connect(bgmCtx.destination);
  }
  return bgmCtx;
}

function playSoftPadChord(ctx: AudioContext, freqs: number[], durationSec: number): void {
  if (!warmFilter) return;
  const now = ctx.currentTime;
  for (const freq of freqs) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.11, now + 0.55);
    g.gain.setValueAtTime(0.095, now + durationSec - 0.65);
    g.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(g);
    g.connect(warmFilter);
    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  }
}

function playBellPluck(ctx: AudioContext, freq: number): void {
  if (!warmFilter) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.13, now + 0.025);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

  osc.connect(g);
  g.connect(warmFilter);
  osc.start(now);
  osc.stop(now + 0.8);
}

function tickStep(): void {
  if (!isPlaying || !bgmCtx || bgmCtx.state !== 'running') return;

  // Trigger a new warm chord pad every 4 steps
  if (stepIndex % 4 === 0) {
    const chordIdx = Math.floor(stepIndex / 4) % CHORDS.length;
    playSoftPadChord(bgmCtx, CHORDS[chordIdx], 3.3);
  }

  // Trigger soft pentatonic bell note on patterned steps
  const note = MELODY_PATTERN[stepIndex % MELODY_PATTERN.length];
  if (note) {
    playBellPluck(bgmCtx, note);
  }

  stepIndex = (stepIndex + 1) % (CHORDS.length * 4);
}

export function startBgm(): void {
  const ctx = ensureAudioGraph();
  if (!ctx || !masterGain) return;

  const wasSuspended = ctx.state === 'suspended';
  if (wasSuspended) {
    ctx
      .resume()
      .then(() => {
        if (isPlaying) tickStep();
      })
      .catch(() => {});
  }

  const now = ctx.currentTime;
  masterGain.gain.cancelScheduledValues(now);
  masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
  masterGain.gain.linearRampToValueAtTime(0.28, now + 0.5);

  if (!isPlaying) {
    isPlaying = true;
    if (!wasSuspended) {
      tickStep();
    }
    stepTimer = window.setInterval(tickStep, 820);
  }
}

export function stopBgm(): void {
  isPlaying = false;
  if (stepTimer !== null) {
    window.clearInterval(stepTimer);
    stepTimer = null;
  }
  if (bgmCtx && masterGain) {
    const now = bgmCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
  }
}

export function isBgmRunning(): boolean {
  return isPlaying && bgmCtx?.state === 'running';
}
