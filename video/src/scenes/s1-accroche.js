/**
 * Scène 1 — images 0 → 150 : l'accroche.
 *
 * Noir. Une lueur verte naît au centre et grandit. « Ce n'est pas le travail
 * qui manque. » se révèle mot par mot ; plus bas, plus petit : « C'est le
 * temps de rappeler. » Temps mort de 20 images, puis le masque circulaire
 * s'ouvre depuis la lueur sur la scène 2.
 * (L'accroche « site dans le téléphone » est gardée dans s1-site-telephone.js.)
 */
import { anim, moves, flash, cue, glow, easeOutExpo, easeInOutSine } from '../motion.js';
import { C, node, place, words, reveal, conceal, wordStarts } from '../kit.js';

export const START = 0;
export const END = 150;
export const POST = 0;

const CX = 540;
const CY = 960;

/* ─── Partition ─── */
const GLOW = 6;
const LINE1 = 22; // 7 mots, jusqu'à 46
const LINE2 = 64; // 5 mots, jusqu'à 80 ; entièrement lisible vers 102
const OUT = 124; // après 20 images de temps mort
export const WIPE = { start: 122, end: 150 };
// passage rapide : le masque circulaire
export const BLUR = [[120, 152, 16]];

const T1 = "Ce n'est pas le travail\nqui manque.";
const T2 = "C'est le temps de rappeler.";

{
  cue('s1 lueur', GLOW);
  wordStarts(T1, LINE1).forEach((f, k) => cue(`s1 ${T1.split(/[ \n]/)[k]}`, f));
  wordStarts(T2, LINE2).forEach((f, k) => cue(`s1 ${T2.split(' ')[k]}`, f));
}

let bg;
let halo;
let core;
let title;
let sub;
let size1 = 96;

export function build(root) {
  bg = node(root, 's1-bg');
  halo = node(root, 's1-halo');
  core = glow(C.green, 0, { shape: 'circle' });
  root.appendChild(core);
  title = node(root, 's1-title');
  title.words = words(title, T1);
  sub = node(root, 's1-sub');
  sub.words = words(sub, T2);
}

/** Une fois les polices chargées : le titre tient dans 860 px de large. */
export function layout() {
  title.style.fontSize = '';
  size1 = Math.min(112, (112 * 860) / title.offsetWidth);
  title.style.fontSize = `${size1}px`;
}

const glowCenter = (f) => ({ x: CX + 18 * Math.sin(f / 47), y: CY - 120 + 14 * Math.sin(f / 61 + 1) });

function cam(f) {
  return { fx: CX, fy: CY, k: moves(f, 1, [0, 150, 0.07, easeInOutSine]) };
}

/** Le centre de la lueur, à l'écran (avant la dérive globale) : le cercle s'ouvre de là. */
export function glowAt(f) {
  const { k } = cam(f);
  const g = glowCenter(f);
  return { x: CX + (g.x - CX) * k, y: CY + (g.y - CY) * k };
}

export function update(f, stage) {
  const view = stage.view(1, cam(f));
  place(bg, '', { x: -60, y: -60, w: 1200, h: 2040 });

  /* la lueur : naît d'un point, grandit lentement, dérive, respire */
  const grow = anim(f, [GLOW, GLOW + 120], [0, 1], easeInOutSine);
  const born = anim(f, [GLOW, GLOW + 22], [0, 1], easeOutExpo);
  const breath = 1 + 0.06 * Math.sin((f - GLOW) / 13);
  const flare = flash(f, WIPE.start - 2, 4, 26);
  const g = glowCenter(f);
  const r = (24 + 120 * grow) * breath;
  core.set(born * (0.4 + 0.35 * grow) + 1.2 * flare);
  place(core, view, { x: g.x - r / 2, y: g.y - r / 2, w: r, h: r });
  const hr = (360 + 1500 * grow) * breath;
  halo.style.opacity = (born * (0.4 + 0.75 * grow) + 0.8 * flare).toFixed(4);
  place(halo, view, { x: g.x - hr / 2, y: g.y - hr / 2, w: hr, h: hr });

  /* les deux phrases ; elles partent dans le masque qui monte quand le cercle s'ouvre */
  const lineH = size1 * 1.04;
  place(title, view, { x: 0, y: CY - 60 - 2 * lineH, w: 1080 });
  place(sub, view, { x: 0, y: CY + 30, w: 1080 });
  reveal(f, title.words, LINE1, { step: 4, dur: 22 });
  reveal(f, sub.words, LINE2, { step: 4, dur: 22 });
  conceal(f, title.words, OUT, { step: 3, dur: 12, byLine: true });
  conceal(f, sub.words, OUT + 6, { dur: 12, byLine: true });
}
