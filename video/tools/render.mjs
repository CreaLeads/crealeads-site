/**
 * Rendu final : Playwright capture les sous-images en 2160 × 3840, on en fait
 * la moyenne image par image (le flou de mouvement), lanczos vers 1080 × 1920,
 * puis x264.
 *
 *   node tools/render.mjs                         toute la vidéo
 *   node tools/render.mjs --from 480 --to 760     une plage d'images finales [from, to)
 *   --samples 4                                   force un nombre d'échantillons partout
 *   --scale 1 --samples 1                         brouillon rapide (1080p, sans flou)
 *   --workers 4 --name scene4                     navigateurs en parallèle, dossier out/<name>/
 *
 * Le flou : chaque image finale k est la moyenne de ses échantillons, pris dans
 * la même fenêtre [k − 0,75 ; k] — les 4 sous-images à 120 fps du brief. Les
 * passages très rapides (déclarés par les scènes, BLUR) prennent 16 échantillons
 * dans cette même fenêtre : même longueur de flou, mais une traînée continue au
 * lieu de 4 copies nettes. C'est exactement ce que fait tmix=frames=4 (somme /
 * nombre, avant la réduction lanczos), avec un nombre d'échantillons variable.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import sharp from 'sharp';
import { openStage } from './browser.mjs';
import { ROOT } from './serve.mjs';
import { shutter } from './shutter.mjs';

sharp.concurrency(2);

const opt = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const from = Number(opt('from', 0));
const to = Number(opt('to', 1200));
const forced = opt('samples', null);
const scale = Number(opt('scale', 2));
const workers = Number(opt('workers', 4));
const name = opt('name', from === 0 && to === 1200 ? 'film' : `f${from}-${to}`);
const W = 1080 * scale;
const H = 1920 * scale;

const dir = path.join(ROOT, 'out', name);
fs.mkdirSync(dir, { recursive: true });
const BT709 = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];

/* ─── le plan : combien d'échantillons pour chaque image ─── */
const probe = await openStage({ scale: 1 });
const plan = [];
for (let k = from; k < to; k++) {
  const samples = forced ? Number(forced) : await probe.page.evaluate((f) => window.__samples(f), k);
  plan.push({ k, subs: shutter(k, samples).map((N) => Math.max(0, N)) });
}
await probe.close();
const total = plan.reduce((n, p) => n + p.subs.length, 0);
const counts = plan.reduce((m, p) => ((m[p.subs.length] = (m[p.subs.length] ?? 0) + 1), m), {});
console.log(`  ${plan.length} images, ${total} captures (${Object.entries(counts).map(([s, n]) => `${n} × ${s}`).join(', ')})`);

/* ─── des tronçons contigus, équilibrés en nombre de captures ─── */
const chunks = [];
{
  let acc = 0;
  let current = [];
  for (const p of plan) {
    current.push(p);
    acc += p.subs.length;
    if (acc >= (total / workers) * (chunks.length + 1) && chunks.length < workers - 1) {
      chunks.push(current);
      current = [];
    }
  }
  if (current.length) chunks.push(current);
}

function encoder(file) {
  const p = spawn(
    ffmpeg,
    ['-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1080x1920', '-framerate', '30', '-i', '-',
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-c:v', 'libx264', '-crf', '18', '-preset', 'slow',
      '-pix_fmt', 'yuv420p', ...BT709, '-movflags', '+faststart', file],
    { stdio: ['pipe', 'inherit', 'inherit'] },
  );
  const done = new Promise((resolve, reject) => p.on('close', (code) => (code ? reject(new Error(`ffmpeg ${code}`)) : resolve())));
  return { stdin: p.stdin, done };
}

const write = (stream, buf) => (stream.write(buf) ? null : new Promise((r) => stream.once('drain', r)));

/* ─── capture, moyenne, réduction ─── */
const t0 = performance.now();
let captured = 0;
const progress = setInterval(() => {
  const s = (performance.now() - t0) / 1000;
  const eta = captured ? (s / captured) * (total - captured) : 0;
  process.stdout.write(`\r  ${captured}/${total} captures · ${(captured / s).toFixed(1)}/s · reste ~${Math.round(eta / 60)} min ${Math.round(eta % 60)} s   `);
}, 2000);

await Promise.all(
  chunks.map(async (list, w) => {
    const stage = await openStage({ scale });
    const out = encoder(path.join(dir, `chunk${w}.mp4`));
    const sum = new Uint32Array(W * H * 3);
    for (const { subs } of list) {
      sum.fill(0);
      for (const N of subs) {
        const png = await stage.capture(N);
        const { data } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
        for (let i = 0; i < data.length; i++) sum[i] += data[i];
        captured++;
      }
      const n = subs.length;
      const avg = Buffer.allocUnsafe(sum.length);
      for (let i = 0; i < sum.length; i++) avg[i] = (sum[i] + (n >> 1)) / n;
      const frame = scale === 1 ? avg : await sharp(avg, { raw: { width: W, height: H, channels: 3 } }).resize(1080, 1920, { kernel: 'lanczos3' }).raw().toBuffer();
      await write(out.stdin, frame);
    }
    out.stdin.end();
    await out.done;
    await stage.close();
  }),
);
clearInterval(progress);
const secs = (performance.now() - t0) / 1000;
console.log(`\n  ${total} captures en ${Math.floor(secs / 60)} min ${Math.round(secs % 60)} s (${(total / secs).toFixed(1)}/s)`);

/* ─── assemblage sans réencodage ─── */
const listFile = path.join(dir, 'chunks.txt');
fs.writeFileSync(listFile, chunks.map((_, w) => `file 'chunk${w}.mp4'`).join('\n'));
await new Promise((resolve, reject) => {
  const p = spawn(ffmpeg, ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', listFile, '-c', 'copy', '-movflags', '+faststart', path.join(dir, 'final.mp4')], { stdio: 'inherit' });
  p.on('close', (code) => (code ? reject(new Error(`concat ${code}`)) : resolve()));
});
chunks.forEach((_, w) => fs.rmSync(path.join(dir, `chunk${w}.mp4`)));
fs.rmSync(listFile);
console.log(`  → out/${name}/final.mp4`);
