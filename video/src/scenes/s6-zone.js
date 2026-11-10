/**
 * Scène 6 — images 950 → 1080 : l'exclusivité.
 *
 * Le cercle s'ouvre depuis l'épingle de Vincennes (scène 5) ; à l'intérieur,
 * la caméra recule depuis Vincennes et découvre l'Île-de-France qui se dessine
 * au trait. Des dizaines d'épingles grises tombent, puis toutes disparaissent
 * sauf une — Vincennes — qui grandit et pulse.
 */
import { anim, flash, cue, staggerMass, backOut, easeOutExpo, easeInExpo, easeInOutQuint, glow, lerp, mixColor } from '../motion.js';
import { C, node, svg, place, show, words, reveal, draw, wordStarts } from '../kit.js';
import { random } from '../stage.js';
import { pinAt, WIPE as WIPE5 } from './s5-produit.js';

export const START = 950;
export const END = 1080;
export const PRE = 24; // visible dans le cercle qui s'ouvre depuis la scène 5
export const POST = 14; // jusqu'à ce que le balayage vert l'ait recouverte
// passages rapides : le recul de la caméra, la pluie d'épingles, leur disparition
export const BLUR = [[936, 994, 8], [994, 1008, 16]];

/* ─── La carte : projection équirectangulaire autour de 48,8° N ─── */
const MAP = { cx: 540, cy: 900, k: 640, lon0: 2.47, lat0: 48.68 };
const proj = ([lon, lat]) => ({ x: MAP.cx + (lon - MAP.lon0) * Math.cos((48.8 * Math.PI) / 180) * MAP.k, y: MAP.cy - (lat - MAP.lat0) * MAP.k });

// contour stylisé de la région (sens horaire depuis le nord-ouest)
const OUTLINE = [
  [1.61, 49.08], [1.72, 49.14], [1.84, 49.18], [1.98, 49.17], [2.12, 49.2], [2.25, 49.17], [2.38, 49.16], [2.5, 49.17],
  [2.62, 49.1], [2.78, 49.08], [2.95, 49.1], [3.08, 49.1], [3.2, 49.03], [3.33, 49.0], [3.45, 48.94], [3.5, 48.84],
  [3.56, 48.73], [3.48, 48.6], [3.42, 48.48], [3.38, 48.38], [3.22, 48.36], [3.06, 48.29], [2.94, 48.17], [2.78, 48.13],
  [2.62, 48.19], [2.5, 48.15], [2.4, 48.28], [2.24, 48.31], [2.1, 48.3], [1.98, 48.4], [1.86, 48.48], [1.76, 48.57],
  [1.64, 48.66], [1.54, 48.75], [1.46, 48.86], [1.5, 48.97],
];
const PARIS = [[2.25, 48.86], [2.29, 48.89], [2.35, 48.902], [2.41, 48.885], [2.42, 48.848], [2.37, 48.818], [2.3, 48.826], [2.26, 48.842]];
const RING = [[2.15, 48.9], [2.22, 48.97], [2.35, 49.01], [2.52, 48.98], [2.6, 48.91], [2.6, 48.8], [2.52, 48.72], [2.38, 48.7], [2.24, 48.73], [2.15, 48.8]];
// les limites entre départements de la grande couronne, depuis la petite couronne vers le contour
const BORDERS = [
  [[2.18, 48.94], [2.08, 48.99], [1.93, 49.02], [1.77, 49.06], [1.62, 49.08]], // 95 | 78
  [[2.57, 48.95], [2.6, 49.03], [2.62, 49.1]], // 95 | 77
  [[2.52, 48.72], [2.55, 48.6], [2.49, 48.45], [2.47, 48.3], [2.5, 48.16]], // 77 | 91
  [[2.2, 48.74], [2.12, 48.64], [2.05, 48.5], [1.98, 48.41]], // 91 | 78
];
const VINCENNES = proj([2.44, 48.848]);

/** Courbe lisse (Catmull-Rom) à travers des points projetés. */
function smooth(points, closed) {
  const p = points.map(proj);
  const n = p.length;
  const at = (i) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    const c1 = { x: b.x + (c.x - a.x) / 6, y: b.y + (c.y - a.y) / 6 };
    const c2 = { x: c.x - (e.x - b.x) / 6, y: c.y - (e.y - b.y) / 6 };
    d += `C${c1.x.toFixed(1)} ${c1.y.toFixed(1)} ${c2.x.toFixed(1)} ${c2.y.toFixed(1)} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`;
  }
  return closed ? `${d}Z` : d;
}

function inside(pt, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i];
    const b = poly[j];
    if (a.y > pt.y !== b.y > pt.y && pt.x < ((b.x - a.x) * (pt.y - a.y)) / (b.y - a.y) + a.x) c = !c;
  }
  return c;
}

/* ─── Partition ─── */
const OUTLINE_AT = 940;
const RING_AT = 944;
const BORDER_AT = [947, 950, 953, 956];
const PARIS_AT = 959;
const LABEL_AT = 963;
const PINS = 970; // des dizaines d'épingles, 2 sous-images d'écart
const VANISH = 994; // toutes s'en vont sauf une, une sous-image d'écart
const CHOSEN = 1006;
const TEXT = 1012;
const PULSES = [1014, 1036, 1058];
const LINE = 'Dix artisans accompagnés.\nPas cinquante.';
const POP = backOut(1.7);
const GROW = backOut(1.2);

/* les épingles : réparties dans la région, à distance les unes des autres ; Vincennes est l'une d'elles */
const pins = [];
{
  const poly = OUTLINE.map(proj);
  const rnd = random(61);
  const all = [{ ...VINCENNES, chosen: true }];
  for (let tries = 0; all.length < 42 && tries < 5000; tries++) {
    const pt = { x: 160 + rnd() * 760, y: 560 + rnd() * 720 };
    if (!inside(pt, poly)) continue;
    if (all.some((q) => Math.hypot(q.x - pt.x, q.y - pt.y) < 64)) continue;
    all.push(pt);
  }
  // elles tombent du centre vers les bords : Vincennes au milieu de la vague
  all.sort((a, b) => Math.hypot(a.x - 540, a.y - 900) - Math.hypot(b.x - 540, b.y - 900));
  all.forEach((pt, k) => pins.push({ ...pt, in: PINS + staggerMass(k, 2) }));
  pins.filter((p) => !p.chosen).forEach((p, k) => (p.out = VANISH + staggerMass(k, 1)));
}

{
  cue('s6 contour', OUTLINE_AT);
  cue('s6 petite couronne', RING_AT);
  BORDER_AT.forEach((f, i) => cue(`s6 limite ${i + 1}`, f));
  cue('s6 Paris', PARIS_AT);
  cue('s6 « Île-de-France »', LABEL_AT);
  pins.forEach((p, k) => cue(`s6 épingle ${k + 1}`, p.in, 'épingles'));
  cue("s6 l'épingle qui reste", CHOSEN);
  wordStarts(LINE, TEXT).forEach((f, k) => cue(`s6 phrase · ${LINE.split(/[ \n]/)[k]}`, f));
}

const PIN = 'M12 22s-7-6.1-7-12a7 7 0 0 1 14 0c0 5.9-7 12-7 12z M12 7.4a2.6 2.6 0 1 0 0 5.2a2.6 2.6 0 1 0 0-5.2z';

let map;
let mapGlow;
let label;
let pinEls;
let chosenGlow;
let rings;
let title;

export function build(root) {
  const s = svg('svg', { class: 's6-map', viewBox: '0 0 1080 1920', width: 1080, height: 1920 });
  svg('path', { d: smooth(OUTLINE, true), pathLength: 1, class: 'outline' }, s);
  svg('path', { d: smooth(RING, true), pathLength: 1, class: 'inner' }, s);
  for (const b of BORDERS) svg('path', { d: smooth(b, false), pathLength: 1, class: 'inner' }, s);
  svg('path', { d: smooth(PARIS, true), pathLength: 1, class: 'paris' }, s);
  mapGlow = glow(C.green, 0, { shape: s });
  root.appendChild(mapGlow);
  map = node(root, 's6-mapcore');
  map.appendChild(s.cloneNode(true));

  label = node(root, 's6-label');
  label.words = words(label, 'Île-de-France');

  pinEls = pins.map((p) => {
    const el = node(root, p.chosen ? 's6-pin chosen' : 's6-pin', `<svg viewBox="0 0 24 24"><path d="${PIN}"/></svg>`);
    return el;
  });
  chosenGlow = glow(C.green, 0, { shape: 'circle' });
  root.appendChild(chosenGlow);
  rings = PULSES.map(() => node(root, 's6-ring'));

  title = node(root, 's6-title');
  title.words = words(title, LINE);
}

/**
 * La caméra part de Vincennes, posée là où était l'épingle de la scène 5 (le
 * centre du cercle), zoomée 2,4 fois, et recule jusqu'à la région entière.
 */
function cam(f) {
  const anchor = pinAt(WIPE5.start);
  const k0 = 2.4;
  const f0 = { x: VINCENNES.x - (anchor.x - 540) / k0, y: VINCENNES.y - (anchor.y - 960) / k0 };
  const t = easeInOutQuint((f - 932) / 58);
  return { fx: lerp(f0.x, 540, t), fy: lerp(f0.y, 930, t), k: lerp(k0, 1, t) };
}

export function update(f, stage) {
  const view = stage.view(1, cam(f));

  /* la carte se dessine au trait : le contour, puis les limites, puis Paris */
  place(map, view, { x: 0, y: 0, w: 1080, h: 1920 });
  place(mapGlow, view, { x: 0, y: 0, w: 1080, h: 1920 });
  const starts = [OUTLINE_AT, RING_AT, ...BORDER_AT, PARIS_AT];
  const progress = starts.map((t, i) => anim(f, [t, t + (i === 0 ? 26 : 22)], [0, 1], easeOutExpo));
  map.querySelectorAll('path').forEach((p, i) => draw(p, progress[i]));
  mapGlow.each((copy) => copy.querySelectorAll('path').forEach((p, i) => draw(p, progress[i])));
  mapGlow.set(0.32 * progress[0] + 0.5 * flash(f, OUTLINE_AT + 3, 4, 30));

  place(label, view, { x: 540 - 160, y: 452, w: 320 });
  reveal(f, label.words, LABEL_AT, { dur: 20 });

  /* les épingles */
  pins.forEach((p, k) => {
    const el = pinEls[k];
    const s = anim(f, [p.in, p.in + 18], [0, 1], POP);
    const drop = anim(f, [p.in, p.in + 18], [-60, 0], easeOutExpo);
    const out = p.chosen ? 0 : anim(f, [p.out, p.out + 10], [0, 1], easeInExpo);
    let scale = s * (1 - out);
    if (p.chosen) {
      // elle grandit en backOut et passe au vert
      scale *= anim(f, [CHOSEN, CHOSEN + 22], [1, 2.6], GROW);
      el.style.color = mixColor(C.grey, C.green, anim(f, [CHOSEN, CHOSEN + 10], [0, 1], easeOutExpo));
    }
    show(el, f > p.in && out < 1);
    place(el, view, { x: p.x - 15, y: p.y - 30 + drop, w: 30, h: 30, s: Math.max(0.001, scale), ox: 0.5, oy: 1 });
  });

  /* l'épingle qui reste pulse : sa lueur s'allume 3 images après elle, des anneaux partent */
  const v = VINCENNES;
  const glowOn = anim(f, [CHOSEN + 3, CHOSEN + 25], [0, 1], easeOutExpo);
  chosenGlow.set(0.9 * glowOn + 0.25 * glowOn * Math.sin((f - CHOSEN) / 6) + 0.8 * flash(f, CHOSEN + 3, 4, 24));
  place(chosenGlow, view, { x: v.x - 22, y: v.y - 70, w: 44, h: 44 });
  rings.forEach((ring, i) => {
    const t0 = PULSES[i];
    const r = anim(f, [t0, t0 + 28], [16, 130], easeOutExpo);
    show(ring, f > t0 && f < t0 + 28);
    ring.style.opacity = anim(f, [t0, t0 + 28], [0.9, 0], easeOutExpo).toFixed(4);
    place(ring, view, { x: v.x - r, y: v.y - r, w: 2 * r, h: 2 * r });
  });

  /* la phrase */
  place(title, view, { x: 0, y: 1390, w: 1080 });
  reveal(f, title.words, TEXT, { step: 4, dur: 22 });
}
