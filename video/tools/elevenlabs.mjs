/**
 * Voix off ElevenLabs.
 *   node tools/elevenlabs.mjs voix                 cherche des voix d'homme mûres en français, télécharge leurs aperçus (gratuit)
 *   node tools/elevenlabs.mjs essai ID [ID…]        une phrase d'essai par voix (quelques centaines de caractères)
 *   node tools/elevenlabs.mjs generer ID           les phrases, calées sur l'image (voix de la bibliothèque)
 *   node tools/elevenlabs.mjs generer sur-mesure-2 les phrases avec la voix créée sur mesure n° 2 (enregistrée d'abord)
 *   --model eleven_v3                              modèle de synthèse (par défaut : v3 pour le sur-mesure, multilingual v2 sinon)
 * La clé se lit dans ELEVENLABS_API_KEY ou dans video/.env.local (jamais versionné, jamais affiché).
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import ffmpeg from 'ffmpeg-static';
import { ROOT } from './serve.mjs';
import { SCRIPT } from './voix-texte.mjs';

const API = 'https://api.elevenlabs.io/v1';
const OUT = path.join(ROOT, 'out', 'voix');
fs.mkdirSync(path.join(OUT, 'apercus'), { recursive: true });

function key() {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY.trim();
  const file = path.join(ROOT, '.env.local');
  const line = fs.existsSync(file) && fs.readFileSync(file, 'utf8').split('\n').find((l) => l.startsWith('ELEVENLABS_API_KEY='));
  if (!line) throw new Error('Clé absente : ajoutez ELEVENLABS_API_KEY=… dans video/.env.local');
  return line.slice('ELEVENLABS_API_KEY='.length).trim().replace(/^["']|["']$/g, '');
}

async function api(method, url, body) {
  const res = await fetch(`${API}${url}`, {
    method,
    headers: { 'xi-api-key': key(), 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${url} → ${res.status} ${(await res.text()).slice(0, 300)}`);
  return res;
}

const duration = (file) => {
  const r = spawnSync(ffmpeg, ['-i', file, '-f', 'null', '-'], { encoding: 'utf8' });
  const m = [...r.stderr.matchAll(/time=(\d+):(\d+):([\d.]+)/g)].at(-1);
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
};

// le texte des phrases, tel que la voix doit le lire
const say = (t) => t.replace(/\[\[[^\]]+\]\]\s*/g, '');

/* ─── voix : recherche dans la bibliothèque, aperçus gratuits ─── */
async function voices() {
  const found = new Map();
  for (const age of ['middle_aged', 'old']) {
    const q = new URLSearchParams({ language: 'fr', gender: 'male', age, page_size: '100', sort: 'usage_character_count_1y' });
    const { voices } = await (await api('GET', `/shared-voices?${q}`)).json();
    for (const v of voices) found.set(v.voice_id, v);
  }
  const wanted = /narrat|advert|inform|educat|calm|deep|warm|mature|confident|profession|pos|grave|chaleur|narrateur/i;
  const list = [...found.values()]
    .map((v) => ({ ...v, score: (wanted.test(`${v.use_case} ${v.descriptive} ${v.description}`) ? 1e12 : 0) + (v.usage_character_count_1y ?? 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
  fs.writeFileSync(path.join(OUT, 'candidats.json'), JSON.stringify(list, null, 2));
  for (const [i, v] of list.entries()) {
    const fr = (v.verified_languages ?? []).find((l) => l.language === 'fr' && l.preview_url);
    const url = fr?.preview_url ?? v.preview_url;
    const file = path.join(OUT, 'apercus', `${i + 1}-${v.name.replace(/[^\w-]+/g, '_').slice(0, 40)}.mp3`);
    if (url) fs.writeFileSync(file, Buffer.from(await (await fetch(url)).arrayBuffer()));
    console.log(`${i + 1}. ${v.name} · ${v.age} · ${v.accent ?? ''} · ${v.use_case ?? ''} · ${v.descriptive ?? ''}\n   ${v.voice_id} · ${(v.description ?? '').slice(0, 140)}\n   → ${path.relative(ROOT, file)}`);
  }
}

/* une voix de la bibliothèque s'ajoute au compte avant d'être utilisée */
async function ensureVoice(id) {
  const mine = await (await api('GET', `/voices/${id}`).catch(() => null))?.json?.();
  if (mine?.voice_id) return id;
  const cand = JSON.parse(fs.readFileSync(path.join(OUT, 'candidats.json'), 'utf8')).find((v) => v.voice_id === id);
  if (!cand) throw new Error(`voix ${id} inconnue : lancez d'abord « voix »`);
  const { voice_id } = await (await api('POST', `/voices/add/${cand.public_owner_id}/${id}`, { new_name: `CreaLeads · ${cand.name}`.slice(0, 60) })).json();
  return voice_id;
}

const mi = process.argv.indexOf('--model');
let model = mi > 0 ? process.argv[mi + 1] : null;

/* une voix créée sur mesure (aperçu de text-to-voice) s'enregistre dans le compte avant d'être utilisée */
async function saveDesigned(n) {
  const previews = JSON.parse(fs.readFileSync(path.join(OUT, 'sur-mesure', 'previews.json'), 'utf8'));
  const { id } = previews[n - 1];
  const body = {
    voice_name: `CreaLeads · voix off ${n}`,
    voice_description: 'Homme français de 55 ans, voix grave, chaude et calme, posé, éloquent, débit moderne et naturel.',
    generated_voice_id: id,
  };
  const res = await api('POST', '/text-to-voice', body).catch(() => api('POST', '/text-to-voice/create-voice-from-preview', body));
  return (await res.json()).voice_id;
}

async function tts(id, text, file, { speed = 1, previous, next } = {}) {
  const res = await api('POST', `/text-to-speech/${id}?output_format=mp3_44100_128`, {
    text,
    model_id: model ?? 'eleven_multilingual_v2',
    ...((model ?? 'eleven_multilingual_v2') === 'eleven_multilingual_v2' ? { previous_text: previous, next_text: next } : {}),
    voice_settings: { stability: 0.55, similarity_boost: 0.8, style: 0.2, use_speaker_boost: true, speed },
  });
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
}

/* ─── essai : une phrase par voix ─── */
async function trial(ids) {
  const text = 'Des chantiers signés, pas des contacts. Mais le bouche-à-oreille a une limite. CreaLeads. Des chantiers, pas des clics.';
  for (const id of ids) {
    const voiceId = await ensureVoice(id);
    const file = path.join(OUT, `essai-${id}.mp3`);
    await tts(voiceId, text, file);
    console.log(`→ ${path.relative(ROOT, file)} (${duration(file).toFixed(1)} s)`);
  }
}

/* ─── generer : les 9 phrases, chacune dans sa fenêtre ─── */
async function generate(id) {
  const designed = id.match(/^sur-mesure-(\d)$/);
  if (designed) model ??= 'eleven_v3';
  const voiceId = process.argv.includes('--recaler') ? null : designed ? await saveDesigned(Number(designed[1])) : await ensureVoice(id);
  const lines = SCRIPT.map(([start, end, t]) => ({ start, end, text: say(t) }));
  const parts = [];
  for (const [i, l] of lines.entries()) {
    const file = path.join(OUT, `el-${i}.mp3`);
    const window = l.end - l.start;
    const ctx = { previous: lines[i - 1]?.text, next: lines[i + 1]?.text };
    // --recaler : on garde les prises déjà générées (aucun crédit), on ne refait que le calage
    if (!process.argv.includes('--recaler')) await tts(voiceId, l.text, file, ctx);
    let d = duration(file);
    // trop longue : on la redemande un peu plus rapide (la voix accélère mieux que l'étirement)
    if (d > window * 1.06 && !process.argv.includes('--recaler')) {
      await tts(voiceId, l.text, file, { ...ctx, speed: Math.min(1.2, (d / window) * 1.02) });
      d = duration(file);
    }
    // le dernier ajustement, s'il en reste un, en étirement léger (≤ 8 %, inaudible)
    const tempo = d > window ? Math.min(1.08, d / window) : 1;
    parts.push({ file, start: l.start, tempo });
    console.log(`${l.start.toFixed(2)} s · ${(d / tempo).toFixed(2)} / ${window.toFixed(2)} s · ${l.text}`);
  }
  const inputs = parts.flatMap((p) => ['-i', p.file]);
  const chains = parts.map((p, i) => `[${i}]aresample=48000,atempo=${p.tempo.toFixed(4)},adelay=${Math.round(p.start * 1000)}|${Math.round(p.start * 1000)}[a${i}]`).join(';');
  const mix = `${chains};${parts.map((_, i) => `[a${i}]`).join('')}amix=inputs=${parts.length}:normalize=0,highpass=f=70,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,loudnorm=I=-16:TP=-1.5:LRA=7,apad=whole_dur=40`;
  const r = spawnSync(ffmpeg, ['-y', '-v', 'error', ...inputs, '-filter_complex', mix, '-ac', '2', '-ar', '48000', '-t', '40', path.join(OUT, 'voix.wav')], { encoding: 'utf8' });
  if (r.status) throw new Error(r.stderr);
  console.log('→ out/voix/voix.wav (puis : node tools/voice.mjs <vidéo muette> <vidéo finale> --mix-only)');
}

const [cmd, ...rest] = process.argv.slice(2);
if (cmd === 'voix') await voices();
else if (cmd === 'essai') await trial(rest);
else if (cmd === 'generer') await generate(rest[0]);
else console.log('usage : voix | essai ID [ID…] | generer ID');
