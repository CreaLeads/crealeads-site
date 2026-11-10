/**
 * Scène 7 — images 1080 → 1200 : la signature.
 *
 * Un balayage vertical fait monter un fond vert profond. « CreaLeads.ai »
 * en 900 se révèle, sa lueur gonfle puis se stabilise ; dessous, « Plus une
 * demande ne se perd. ». La lueur respire jusqu'à la dernière image.
 */
import { anim, moves, cue, glow, easeOutExpo, easeInOutQuint, easeInOutSine, seq } from '../motion.js';
import { C, node, place, words, reveal, wordStarts } from '../kit.js';

export const START = 1080;
export const END = 1200;
export const PRE = 6; // le fond vert monte pendant le balayage (1074 → 1094)
// passage rapide : le balayage
export const BLUR = [[1072, 1096, 16]];

export const WIPE = { start: 1074, end: 1094 };
const MARK = 1096;
const TAG = 1124;
const TAGLINE = 'Plus une demande ne se perd.';

{
  cue('s7 CreaLeads.ai', MARK);
  wordStarts(TAGLINE, TAG).forEach((f, k) => cue(`s7 ${TAGLINE.split(' ')[k]}`, f));
}

let bg;
let blobs;
let mark;
let markGlow;
let glowWords;
let tagline;

function markHTML(el) {
  // « CreaLeads » et « .ai » : un seul mot, deux tons
  const list = words(el, 'CreaLeads.ai');
  const inner = list[0].inner;
  inner.innerHTML = 'CreaLeads<span class="ai">.ai</span>';
  return list;
}

export function build(root) {
  bg = node(root, 's7-bg');
  blobs = [0, 1, 2].map((i) => node(root, `s7-blob b${i}`));

  // la lueur a la forme exacte du mot : trois copies floues du texte, révélées avec lui
  const shape = document.createElement('div');
  shape.className = 's7-mark';
  markGlow = glow(C.green, 0, { shape });
  root.appendChild(markGlow);
  glowWords = [];
  markGlow.each((copy) => glowWords.push(markHTML(copy)));

  mark = node(root, 's7-mark');
  mark.words = markHTML(mark);

  tagline = node(root, 's7-tagline');
  tagline.words = words(tagline, TAGLINE);
}

/** Une fois les polices chargées : la marque tient dans 860 px de large. */
export function layout() {
  for (const el of [mark, ...markGlow.querySelectorAll('.s7-mark')]) el.style.fontSize = '';
  const probe = mark.words[0].outer;
  const size = Math.min(150, (150 * 860) / probe.offsetWidth);
  for (const el of [mark, ...markGlow.querySelectorAll('.s7-mark')]) el.style.fontSize = `${size}px`;
}

function cam(f) {
  // une poussée lente, jusqu'à la dernière image
  return { fx: 540, fy: 940, k: moves(f, 1, [START - 6, END, 0.06, easeInOutSine]) };
}

export function update(f, stage) {
  const view = stage.view(1, cam(f));
  const deep = stage.view(0.4, cam(f));

  /* le fond vert profond, et ses propres lueurs qui dérivent (arrière-plan) */
  place(bg, '', { x: -60, y: -60, w: 1200, h: 2040 });
  const drift = [
    { x: 300 + 70 * Math.sin(f / 37), y: 640 + 50 * Math.sin(f / 29 + 1), s: 1100 },
    { x: 820 + 60 * Math.sin(f / 31 + 2), y: 1300 + 70 * Math.sin(f / 41), s: 1200 },
    { x: 540 + 40 * Math.sin(f / 23 + 4), y: 960 + 30 * Math.sin(f / 33 + 3), s: 900 },
  ];
  blobs.forEach((b, i) => place(b, deep, { x: drift[i].x - drift[i].s / 2, y: drift[i].y - drift[i].s / 2, w: drift[i].s, h: drift[i].s }));

  /* la marque : masque qui monte ; la lueur gonfle, se stabilise, puis respire */
  const geo = { x: 0, y: 830, w: 1080 };
  place(mark, view, geo);
  place(markGlow, view, geo);
  reveal(f, mark.words, MARK, { dur: 24 });
  for (const list of glowWords) reveal(f, list, MARK, { dur: 24 });
  const swell = seq(f, 0, [MARK + 2, MARK + 24, 1.9, easeOutExpo], [MARK + 24, MARK + 50, 1.15, easeInOutQuint]);
  const breath = 0.16 * anim(f, [MARK + 40, MARK + 60], [0, 1], easeInOutSine) * Math.sin((f - MARK - 40) / 9);
  markGlow.set(swell + breath);

  /* la signature */
  place(tagline, view, { x: 0, y: 1012, w: 1080 });
  reveal(f, tagline.words, TAG, { step: 4, dur: 22 });
}
