import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const outDir = path.join(projectRoot, 'public', 'audio');
fs.mkdirSync(outDir, { recursive: true });

const SAMPLE_RATE = 44100;

function writeWav(filePath, samples) {
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // PCM chunk size
  buffer.writeUInt16LE(1, 20);  // PCM format
  buffer.writeUInt16LE(1, 22);  // mono
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 2, 28);
  buffer.writeUInt16LE(2, 32);  // block align
  buffer.writeUInt16LE(16, 34); // bits per sample
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * 2, 40);

  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filePath, buffer);
}

/**
 * Generates an 8-second warm, seamless ambient chord loop (Fmaj7 -> G6 -> Em7 -> Am7)
 */
function createWarmBgmLoop() {
  const durationSec = 8.0;
  const totalSamples = Math.floor(SAMPLE_RATE * durationSec);
  const samples = new Float32Array(totalSamples);

  // 4 chords, 2 seconds each
  const chords = [
    [174.61, 261.63, 329.63, 440.0], // Fmaj7
    [196.0, 293.66, 329.63, 493.88], // G6
    [164.81, 246.94, 293.66, 392.0], // Em7
    [220.0, 261.63, 329.63, 392.0],  // Am7
  ];

  const chordSamples = Math.floor(totalSamples / chords.length);

  for (let c = 0; c < chords.length; c++) {
    const notes = chords[c];
    const startIdx = c * chordSamples;

    for (let i = 0; i < chordSamples; i++) {
      const tLocal = i / SAMPLE_RATE;
      const tNorm = i / chordSamples;

      // Smooth fade-in and fade-out per chord bar so loop is seamless
      const env =
        Math.sin(Math.min(1, tNorm / 0.12) * (Math.PI / 2)) *
        Math.cos(Math.max(0, (tNorm - 0.85) / 0.15) * (Math.PI / 2));

      let sum = 0;
      for (let n = 0; n < notes.length; n++) {
        // Slight arpeggio stagger for gentle Rhodes/kalimba warmth
        const noteDelay = n * 0.055;
        if (tLocal >= noteDelay) {
          const nt = tLocal - noteDelay;
          const pluckEnv = Math.exp(-nt * 0.9);
          const freq = notes[n];
          sum +=
            (Math.sin(2 * Math.PI * freq * nt) * 0.7 +
              Math.sin(2 * Math.PI * freq * 2 * nt) * 0.12 * Math.exp(-nt * 2.5)) *
            pluckEnv;
        }
      }
      samples[startIdx + i] += (sum / notes.length) * env * 0.48;
    }
  }

  return samples;
}

/**
 * Generates a soft bubble/marimba pop SFX (~0.18s) for card appearances
 */
function createSoftPop() {
  const durationSec = 0.18;
  const totalSamples = Math.floor(SAMPLE_RATE * durationSec);
  const samples = new Float32Array(totalSamples);

  let phase = 0;
  for (let i = 0; i < totalSamples; i++) {
    const t = i / SAMPLE_RATE;
    const freq = 480 + 420 * Math.min(1, t / 0.06);
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const env = Math.sin(Math.min(1, t / 0.01) * (Math.PI / 2)) * Math.exp(-t * 24);
    samples[i] = Math.sin(phase) * env * 0.55;
  }
  return samples;
}

/**
 * Generates a gentle airy whoosh (~0.32s) for motion transitions & camera pans
 */
function createSoftWhoosh() {
  const durationSec = 0.32;
  const totalSamples = Math.floor(SAMPLE_RATE * durationSec);
  const samples = new Float32Array(totalSamples);

  let lp1 = 0;
  let lp2 = 0;
  for (let i = 0; i < totalSamples; i++) {
    const t = i / SAMPLE_RATE;
    const progress = t / durationSec;
    const env = Math.sin(progress * Math.PI);
    const white = Math.random() * 2 - 1;

    // Gentle low-pass smoothing for soft air feel
    const cutoff = 0.03 + 0.09 * Math.sin(progress * Math.PI);
    lp1 += cutoff * (white - lp1);
    lp2 += cutoff * (lp1 - lp2);

    samples[i] = lp2 * env * 0.8;
  }
  return samples;
}

writeWav(path.join(outDir, 'bgm-lofi.wav'), createWarmBgmLoop());
writeWav(path.join(outDir, 'sfx-pop.wav'), createSoftPop());
writeWav(path.join(outDir, 'sfx-whoosh.wav'), createSoftWhoosh());

console.log('Generated bgm-lofi.wav, sfx-pop.wav, sfx-whoosh.wav in public/audio/');
