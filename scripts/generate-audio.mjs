import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const outDir = path.join(projectRoot, 'public', 'audio');

fs.mkdirSync(outDir, { recursive: true });

const rootLessons = JSON.parse(
  fs.readFileSync(path.join(projectRoot, 'src', 'data', 'rootAffixLessons.json'), 'utf8')
);
const sceneLessons = JSON.parse(
  fs.readFileSync(path.join(projectRoot, 'src', 'data', 'sceneLessons.json'), 'utf8')
);

async function synthesizeToFile(tts, text, filePath) {
  if (fs.existsSync(filePath) && fs.statSync(filePath).size > 500) {
    return;
  }
  const { audioStream } = tts.toStream(text, { rate: 0.92 });
  await new Promise((resolve, reject) => {
    const writeStream = fs.createWriteStream(filePath);
    audioStream.on('error', reject);
    writeStream.on('error', reject);
    writeStream.on('finish', resolve);
    audioStream.pipe(writeStream);
  });
}

async function main() {
  const tts = new MsEdgeTTS({
    connectionTimeoutMs: 15000,
    synthesisTimeoutMs: 30000,
  });
  await tts.setMetadata('en-US-AriaNeural', OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3);

  const jobs = [];

  for (const lesson of rootLessons) {
    for (const card of lesson.cards) {
      jobs.push({
        label: `root-${card.id}-word`,
        text: card.word,
        filePath: path.join(outDir, `root-${card.id}-word.mp3`),
      });
      jobs.push({
        label: `root-${card.id}-example`,
        text: card.exampleEn,
        filePath: path.join(outDir, `root-${card.id}-example.mp3`),
      });
    }
  }

  for (const scene of sceneLessons) {
    for (const spot of scene.hotspots) {
      jobs.push({
        label: `scene-${spot.id}-word`,
        text: spot.word,
        filePath: path.join(outDir, `scene-${spot.id}-word.mp3`),
      });
      jobs.push({
        label: `scene-${spot.id}-example`,
        text: spot.exampleEn,
        filePath: path.join(outDir, `scene-${spot.id}-example.mp3`),
      });
    }
  }

  console.log(`Generating ${jobs.length} MP3 voiceover files into public/audio/ ...`);
  for (const job of jobs) {
    await synthesizeToFile(tts, job.text, job.filePath);
    console.log(`  ✓ ${job.label}.mp3`);
  }
  console.log('All audio files ready!');
  process.exit(0);
}

main().catch((err) => {
  console.error('Audio generation failed:', err);
  process.exit(1);
});
