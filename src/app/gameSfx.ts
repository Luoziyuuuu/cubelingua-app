let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      ctx = new AudioCtx();
    }
  }
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
  return ctx;
}

function tone(
  freqStart: number,
  freqEnd: number,
  durationSec: number,
  type: OscillatorType = 'sine',
  gainPeak = 0.14,
  delaySec = 0
): void {
  const audioCtx = getCtx();
  if (!audioCtx) return;

  const start = audioCtx.currentTime + delaySec;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, start);
  if (freqEnd !== freqStart) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), start + durationSec);
  }

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(gainPeak, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(start);
  osc.stop(start + durationSec + 0.02);
}

export function playClickTick(): void {
  tone(640, 820, 0.06, 'sine', 0.07);
}

export function playCorrectDing(combo = 1): void {
  const step = Math.min(combo - 1, 6);
  const base = 523.25 * Math.pow(1.06, step); // rises gently with combo
  tone(base, base, 0.12, 'triangle', 0.14, 0);
  tone(base * 1.25, base * 1.25, 0.18, 'triangle', 0.14, 0.07);
}

export function playWrongBuzz(): void {
  tone(220, 155, 0.22, 'sawtooth', 0.07, 0);
}

export function playLevelWinFanfare(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    tone(n, n, 0.22, 'triangle', 0.14, idx * 0.09);
  });
}

export function playUnlockSparkle(): void {
  const notes = [659.25, 880, 1174.66, 1318.5];
  notes.forEach((n, idx) => {
    tone(n, n, 0.16, 'sine', 0.12, idx * 0.06);
  });
}
