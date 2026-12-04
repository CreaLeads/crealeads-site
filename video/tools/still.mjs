/**
 * Images fixes pour juger une scène sans tout rendre.
 *   node tools/still.mjs 600 612 640            images finales nettes (un seul échantillon)
 *   node tools/still.mjs --blur 612             + le composite des 4 sous-images, comme le rendu
 *   node tools/still.mjs --blur --samples 16 612   avec 16 échantillons sur la même fenêtre
 * Sortie : out/stills/, en 1080 × 1920 (rendu 2×, réduit en lanczos comme la vidéo).
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import { openStage } from './browser.mjs';
import { ROOT } from './serve.mjs';
import { shutter } from './shutter.mjs';

const args = process.argv.slice(2);
const blur = args.includes('--blur');
const si = args.indexOf('--samples');
const samples = si >= 0 ? Number(args[si + 1]) : 4;
const frames = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--samples').map(Number);
const dir = path.join(ROOT, 'out', 'stills');
const tmp = path.join(dir, '_sub');
fs.mkdirSync(tmp, { recursive: true });

const stage = await openStage();
const times = [];
for (const f of frames) {
  const name = `f${String(f).padStart(4, '0')}`;
  const subs = blur ? shutter(f, samples) : [4 * f];
  const files = [];
  for (const N of subs) {
    const t = performance.now();
    const png = await stage.capture(Math.max(0, N));
    times.push(performance.now() - t);
    const file = path.join(tmp, `${N}.png`);
    fs.writeFileSync(file, png);
    files.push(file);
  }
  const scale = 'scale=1080:1920:flags=lanczos';
  const sharp = spawnSync(ffmpeg, ['-y', '-v', 'error', '-i', files.at(-1), '-vf', scale, path.join(dir, `${name}.png`)]);
  if (sharp.status) throw new Error(sharp.stderr.toString());
  if (blur) {
    const inputs = files.flatMap((file) => ['-i', file]);
    const mix = `${files.map((_, i) => `[${i}]`).join('')}mix=inputs=${files.length}:weights='${files.map(() => 1).join(' ')}',${scale}`;
    const suffix = samples === 4 ? 'flou' : `flou${samples}`;
    const r = spawnSync(ffmpeg, ['-y', '-v', 'error', ...inputs, '-filter_complex', mix, path.join(dir, `${name}-${suffix}.png`)]);
    if (r.status) throw new Error(r.stderr.toString());
  }
  console.log(`${name} ok`);
}

await stage.close();
fs.rmSync(tmp, { recursive: true, force: true });
const avg = times.reduce((a, b) => a + b, 0) / times.length;
console.log(`capture : ${avg.toFixed(0)} ms / sous-image en moyenne (${times.length} captures)`);
