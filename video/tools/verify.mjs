/**
 * Vérifie une vidéo rendue contre les critères de réussite.
 *   node tools/verify.mjs out/scene4/final.mp4 [--start 480] [--frames 514,634]
 *   - aucune image identique à la précédente (empreinte MD5 de chaque image)
 *   - différence minimale entre deux images consécutives
 *   - extrait les images demandées (numéros d'image du film) dans out/<dossier>/verif/
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';

const file = process.argv[2];
const opt = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const start = Number(opt('start', 0));
const pick = opt('frames', '').split(',').filter(Boolean).map(Number);

const md5 = spawnSync(ffmpeg, ['-v', 'error', '-i', file, '-f', 'framemd5', '-'], { maxBuffer: 1 << 28 }).stdout.toString();
const hashes = md5.split('\n').filter((line) => line && !line.startsWith('#')).map((line) => line.split(',').at(-1).trim());
let identical = 0;
for (let i = 1; i < hashes.length; i++) if (hashes[i] === hashes[i - 1]) identical++;
console.log(`${hashes.length} images · ${identical} identique(s) à la précédente`);

// écart moyen (luma) entre images consécutives : le plus petit dit si quelque chose bouge toujours
const stats = spawnSync(
  ffmpeg,
  ['-v', 'error', '-i', file, '-vf', 'tblend=all_mode=difference,signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-', '-f', 'null', '-'],
  { maxBuffer: 1 << 28 },
).stdout.toString();
const diffs = [...stats.matchAll(/YAVG=([\d.]+)/g)].map((m) => Number(m[1]));
if (diffs.length) {
  const min = Math.min(...diffs);
  console.log(`écart moyen entre images consécutives : min ${min.toFixed(3)} · médiane ${diffs.sort((a, b) => a - b)[diffs.length >> 1].toFixed(3)} (niveaux de luma)`);
}

if (pick.length) {
  const out = path.join(path.dirname(file), 'verif');
  fs.mkdirSync(out, { recursive: true });
  for (const f of pick) {
    const target = path.join(out, `image-${f}.png`);
    spawnSync(ffmpeg, ['-y', '-v', 'error', '-i', file, '-vf', `select=eq(n\\,${f - start})`, '-frames:v', '1', target]);
    console.log(`image ${f} → ${path.relative(process.cwd(), target)}`);
  }
}
