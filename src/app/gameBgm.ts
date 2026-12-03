// Bright, cheerful marimba & kalimba study BGM using Web Audio API.
// Light plucked rhythms in C major — airy, uplifting, and gentle on the ears.

let bgmCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let brightFilter: BiquadFilterNode | null = null;
let stepTimer: number | null = null;
let stepIndex = 0;
let isPlaying = false;

// 4-bar upbeat pop progression: C -> F -> C -> G (voiced light & bouncy)
const HARMONY_CHORDS: number[][] = [
  [329.63, 392.0, 523.25], // C (E4 G4 C5)
  [349.23, 440.0, 523.25], // F (F4 A4 C5)
  [329.63, 392.0, 523.25], // C (E4 G4 C5)
  [293.66, 392.0, 493.88], // G (D4 G4 B4)
];

// Soft bouncy root notes (short pluck, zero muddy drone)
const BASS_NOTES: number[] = [
  261.63, // C4
  349.23, // F4
  261.63, // C4
  392.0,  // G4
];

// 32-step cheerful C-major melody (bright, playful, non-repetitive feel)
const MELODY_STEPS: (number | null)[] = [
  // Bar 1 (C)
  523.25, 659.25, 783.99, null,
  880.0,  783.99, 659.25, null,
  // Bar 2 (F)
  698.46, 880.0,  783.99, 659.25,
  587.33, 659.25, 698.46, null,
  // Bar 3 (C)
  659.25, 783.99, 1046.5, null,
  880.0,  783.99, 659.25, 587.33,
  // Bar 4 (G -> resolve)
  587.33, 659.25, 783.99, 659.25,
  587.33, 523.25, 392.0,  null,
];

function ensureAudioGraph(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!bgmCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    bgmCtx = new AudioCtx();

    brightFilter = bgmCtx.createBiquadFilter();
    brightFilter.type = 'lowpass';
    brightFilter.frequency.value = 3600;
    brightFilter.Q.value = 0.5;

    masterGain = bgmCtx.createGain();
    masterGain.gain.value = 0.0001;

    brightFilter.connect(masterGain);
    masterGain.connect(bgmCtx.destination);
  }
  return bgmCtx;
}

function playKalimbaPluck(ctx: AudioContext, freq: number, peak = 0.085, decaySec = 0.28): void {
  if (!brightFilter) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(peak, now + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, now + decaySec);

  osc.connect(g);
  g.connect(brightFilter);
  osc.start(now);
  osc.stop(now + decaySec + 0.03);
}

function playLightUkuleleChord(ctx: AudioContext, freqs: number[]): void {
  if (!brightFilter) return;
  const now = ctx.currentTime;
  // Gentle upward strum offset (18ms between strings) for sunny feel
  freqs.forEach((freq, idx) => {
    const t = now + idx * 0.018;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, t);

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.026, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);

    osc.connect(g);
    g.connect(brightFilter!);
    osc.start(t);
    osc.stop(t + 0.42);
  });
}

function tickStep(): void {
  if (!isPlaying || !bgmCtx || bgmCtx.state !== 'running') return;

  const barIdx = Math.floor(stepIndex / 8) % HARMONY_CHORDS.length;
  const posInBar = stepIndex % 8;

  // Light bouncy root note on beats 1 and 3
  if (posInBar === 0 || posInBar === 4) {
    playKalimbaPluck(bgmCtx, BASS_NOTES[barIdx], 0.055, 0.24);
  }

  // Cheerful light off-beat ukulele strum on beats 2 and 4
  if (posInBar === 2 || posInBar === 6) {
    playLightUkuleleChord(bgmCtx, HARMONY_CHORDS[barIdx]);
  }

  // Playful bright marimba melody
  const melodyFreq = MELODY_STEPS[stepIndex % MELODY_STEPS.length];
  if (melodyFreq) {
    playKalimbaPluck(bgmCtx, melodyFreq, 0.072, 0.3);
  }

  stepIndex = (stepIndex + 1) % MELODY_STEPS.length;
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
  masterGain.gain.linearRampToValueAtTime(0.24, now + 0.35);

  if (!isPlaying) {
    isPlaying = true;
    if (!wasSuspended) {
      tickStep();
    }
    stepTimer = window.setInterval(tickStep, 265);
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
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
  }
}

export function isBgmRunning(): boolean {
  return isPlaying && bgmCtx?.state === 'running';
}
