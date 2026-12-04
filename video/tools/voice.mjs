/**
 * Voix off : chaque phrase est synthétisée (voix macOS), resserrée si besoin
 * pour tenir dans sa fenêtre, posée à son instant, puis mixée sur la vidéo.
 *   node tools/voice.mjs out/crealeads-video-v3.mp4 out/crealeads-video-v4.mp4 [--voice Thomas]
 * Pour une autre voix (enregistrement, voix de synthèse pro) : remplacer out/voix/voix.wav et
 * relancer avec --mix-only.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import { ROOT } from './serve.mjs';

import { SCRIPT } from './voix-texte.mjs';

const [input, output] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const vi = process.argv.indexOf('--voice');
const voice = vi > 0 ? process.argv[vi + 1] : 'Thomas';
const mixOnly = process.argv.includes('--mix-only');
const dir = path.join(ROOT, 'out', 'voix');
fs.mkdirSync(dir, { recursive: true });

const duration = (file) => {
  const r = spawnSync(ffmpeg, ['-i', file, '-f', 'null', '-'], { encoding: 'utf8' });
  const m = [...r.stderr.matchAll(/time=(\d+):(\d+):([\d.]+)/g)].at(-1);
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
};

if (!mixOnly) {
  const parts = [];
  SCRIPT.forEach(([start, end, text], i) => {
    const file = path.join(dir, `p${i}.aiff`);
    // débit naturel d'abord, puis plus rapide si la phrase déborde de sa fenêtre
    let rate = 182;
    let d = 0;
    for (; rate <= 232; rate += 6) {
      spawnSync('say', ['-v', voice, '-r', String(rate), '-o', file, text]);
      d = duration(file);
      if (d <= end - start) break;
    }
    parts.push({ file, start });
    console.log(`${start.toFixed(2)} s · ${d.toFixed(2)} s / ${(end - start).toFixed(2)} s · ${rate} mots/min · ${text.replace(/\[\[[^\]]+\]\]\s*/g, '')}`);
  });
  // chaque phrase à son instant, puis une chaîne de voix off : coupe-bas, compression, -16 LUFS
  const inputs = parts.flatMap((p) => ['-i', p.file]);
  const delays = parts.map((p, i) => `[${i}]aresample=48000,adelay=${Math.round(p.start * 1000)}|${Math.round(p.start * 1000)}[a${i}]`).join(';');
  const mix = `${delays};${parts.map((_, i) => `[a${i}]`).join('')}amix=inputs=${parts.length}:normalize=0,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=90,loudnorm=I=-16:TP=-1.5:LRA=7,apad=whole_dur=40`;
  const r = spawnSync(ffmpeg, ['-y', '-v', 'error', ...inputs, '-filter_complex', mix, '-ac', '2', '-ar', '48000', '-t', '40', path.join(dir, 'voix.wav')], { encoding: 'utf8' });
  if (r.status) throw new Error(r.stderr);
}

const r = spawnSync(
  ffmpeg,
  ['-y', '-v', 'error', '-i', input, '-i', path.join(dir, 'voix.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-af', 'apad', '-c:a', 'aac', '-b:a', '192k', '-t', '40', '-movflags', '+faststart', output],
  { encoding: 'utf8' },
);
if (r.status) throw new Error(r.stderr);
console.log(`→ ${output}`);
