import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

const rootLessons = JSON.parse(
  fs.readFileSync(path.join(projectRoot, 'src', 'data', 'rootAffixLessons.json'), 'utf8')
);
const sceneLessons = JSON.parse(
  fs.readFileSync(path.join(projectRoot, 'src', 'data', 'sceneLessons.json'), 'utf8')
);

const targets = [
  ...rootLessons.map((l) => ({
    id: `RootAffix-${l.id}`,
    out: `out/${l.id}.mp4`,
  })),
  ...sceneLessons.map((s) => ({
    id: `SceneTour-${s.id}`,
    out: `out/scene-${s.id}.mp4`,
  })),
];

console.log(`Rendering ${targets.length} videos into out/ ...`);
for (const target of targets) {
  console.log(`\n▶ Rendering ${target.id} -> ${target.out}`);
  execSync(`npx remotion render src/remotion/index.ts ${target.id} ${target.out}`, {
    cwd: projectRoot,
    stdio: 'inherit',
  });
}
console.log('\nAll videos rendered successfully!');
