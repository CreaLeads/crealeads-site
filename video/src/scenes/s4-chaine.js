/**
 * Scène 4 — images 480 → 760 : la chaîne, le cœur de la vidéo.
 *
 * DEMANDE → QUALIFIÉE → RENDEZ-VOUS → DEVIS, allumés : ce que le produit fait
 * aujourd'hui. Puis CHANTIER, en gris-vert, relié par un trait en pointillé,
 * avec un badge « bientôt » : visible, mais visiblement inactif. La tuile
 * DEMANDE arrive par le zoom traversant (l'icône de la scène 3, passée au
 * vert), puis la carte se déplie depuis elle. Chaque carte lance un trait
 * lumineux ; là où il arrive, un port pulse et la carte suivante en naît.
 * L'impulsion parcourt les quatre étapes allumées en 25 images et s'arrête
 * net devant CHANTIER.
 */
import {
  anim,
  moves,
  flash,
  cue,
  backOut,
  backOutFor,
  spring,
  easeOutExpo,
  easeInExpo,
  easeInOutQuint,
  easeInOutSine,
  glow,
  lerp,
  rgba,
  mixColor,
} from '../motion.js';
import { C, node, svg, place, show, words, reveal, conceal, draw } from '../kit.js';
import { tileScale } from './zoom34.js';
import { TABS, cam5 } from './s5-produit.js';

export const START = 480;
export const END = 760;
export const POST = 196; // repliée en onglets, la chaîne reste dans la fenêtre de la scène 5
// passages rapides : l'élan de caméra, l'impulsion, la sortie de la phrase, le repli
export const BLUR = [[490, 526, 8], [636, 668, 16], [742, 762, 16], [762, 804, 8]];

/* ─── Géométrie (monde 1080 × 1920) ─── */
const BW = 760;
const BH = 118;
const BR = 28;
const BX = 160;
const CX = 540;
const TOP = 286;
const PITCH = 206;
const top = (i) => TOP + i * PITCH;
const TILE = 84;
const TILE_R = 22;
const PAD = 17;
const LABEL_Y = 22; // titre, sous-titre et voyant dans la carte
const SUB_Y = 72;
const DOT_Y = 53;
const LIT = 4; // les quatre premières étapes existent ; la cinquième est à venir
const PORT = 14;
const WIRE_LEN = PITCH - BH;
const HALF = 2 * (BW / 2 - BR) + Math.PI * BR + (BH - 2 * BR); // demi-périmètre d'une carte
const TILE_CX = BX + PAD + TILE / 2;
const TILE_CY = top(0) + PAD + TILE / 2;

const PHONE = 'M6.6 3.5h2.6l1.6 4.2-2 1.5a11 11 0 0 0 6 6l1.5-2 4.2 1.6v2.6a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z';
const STEPS = [
  { label: 'DEMANDE', sub: 'Appel ou formulaire', icon: [PHONE, 'M15 3.5a5.5 5.5 0 0 1 5.5 5.5', 'M15 6.8a2.2 2.2 0 0 1 2.2 2.2'] },
  { label: 'QUALIFIÉE', sub: 'Triée 24\u00A0h/24', icon: ['M4 5h16l-6.2 7.4V18l-3.6 2v-7.6z', 'M8.5 8.5h7'] },
  { label: 'RENDEZ-VOUS', sub: "Posé dans l'agenda", icon: ['M5 5.5h14a1.5 1.5 0 0 1 1.5 1.5v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7A1.5 1.5 0 0 1 5 5.5z', 'M3.5 10h17', 'M8 3.5v4', 'M16 3.5v4', 'M9 14.5l2 2 4-4'] },
  { label: 'DEVIS', sub: 'Envoyé, relancé', icon: ['M7 3h7l4.5 4.5V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z', 'M14 3v4.5h4.5', 'M9 8.5h2.5', 'M9 12h6.5', 'M9 15.5h6.5'] },
  {
    label: 'CHANTIER',
    sub: 'Planning et suivi',
    soon: true,
    icon: ['M5 16.5V15a7 7 0 0 1 14 0v1.5', 'M3 16.5h18v1.2a1.3 1.3 0 0 1-1.3 1.3H4.3A1.3 1.3 0 0 1 3 17.7z', 'M10 8.4v4.1', 'M14 8.4v4.1'],
  },
];

/* ─── Partition (images locales : 0 = image 480) ───
   Un temps fort toutes les 25 images pendant la construction : pulse, puis carte.
   Dans un cycle : carte +0, tuile +5, icône +7, titre +9, port +11, trait +12,
   sous-titre +13 (4 images par mot), voyant +15, pulse sur le bloc suivant +22.
   Le dernier trait, vers CHANTIER, est en pointillé : rien n'y circule encore. */
const PLATE = [12, 37, 62, 87, 112];
const WIRE = [24, 49, 74, 99];
const WIRE_DUR = 18;
const ARRIVE = [34, 59, 84, 109];
const BADGE = 140;
const CHARGE = 156;
const RUN = 160;
const RUN_DUR = 25;
const LAND = RUN + RUN_DUR;
const TITLE = 196;
const TITLE_OUT = 264;
const PHRASE = 'Du premier contact\nau chantier.';
/* Pendant la respiration, la chaîne vit : un point de lumière descend les
   trois traits en cascade, toutes les 40 images (après la phrase). */
const FLOW = 228;
const FLOW_PERIOD = 40;
/* Le repli (image 760) : les traits se rétractent, chaque carte vole jusqu'à
   son onglet dans la fenêtre de la scène 5, 3 images d'écart. */
const FOLD = 280;
const FOLD_CARD = [288, 291, 294, 297, 300];
const TAB_LABEL = 16 / 42; // le titre de la carte devient celui de l'onglet, centré

const PLATE_EASE = backOutFor(0.035); // la carte dépasse d'environ 3 % de sa largeur, puis revient
const TAB_LAND = backOutFor(0.03);
const POP = backOut(1.7); // de 0.6 à 1 : culmine à 1.04
const BADGE_SPRING = spring(1, 300, 17);
const PUNCH = spring(1, 420, 9);
/* L'impulsion est une comète : une tête blanche et trois traînes de plus en
   plus longues et pâles. Chaque couche s'allonge avec la vitesse (base + k·v,
   v en px par image) : à pleine vitesse la tête parcourt ~60 px entre deux
   sous-images ; plus courte que ça, le mélange des 4 sous-images laisserait
   4 traits en escalier au lieu d'une traînée continue. */
const TRAIL = [
  { cls: 'tr3', base: 520, k: 2.6 },
  { cls: 'tr2', base: 260, k: 2.0 },
  { cls: 'tr1', base: 130, k: 1.4 },
  { cls: 'head', base: 60, k: 0.95, sub: 4 },
];
const SPARK = [
  { cls: 'tr2', base: 200, k: 1.2 },
  { cls: 'head', base: 70, k: 0.8, sub: 4 },
];
/* La tête blanche est le seul élément très contrasté et très rapide : on la
   suréchantillonne dans la sous-image (4 copies décalées d'un seizième
   d'image). Avec les 4 sous-images du rendu, son front avance en 16 pas au
   lieu de 4 : la traînée floue est lisse au lieu d'être en escalier. */
const STREAK_MAX = 1250; // longueur maximale d'une traîne, pour savoir quand elle a quitté un tracé

/* Le parcours de l'impulsion : demi-carte, trait, demi-carte… de haut en bas. */
const SEG = [];
{
  let acc = 0;
  for (let i = 0; i < LIT; i++) {
    SEG.push({ kind: 'block', i, a: acc });
    acc += HALF;
    if (i < LIT - 1) {
      SEG.push({ kind: 'wire', i, a: acc });
      acc += WIRE_LEN;
    }
  }
  SEG.total = acc;
}
const segOf = (kind, i) => SEG.find((s) => s.kind === kind && s.i === i);
const impulseAt = (l) => SEG.total * easeInOutSine((l - RUN) / RUN_DUR);
// sa vitesse, en px par image (dérivée de easeInOutSine)
const impulseSpeed = (l) => (l <= RUN || l >= LAND ? 0 : (SEG.total * Math.PI * Math.sin((Math.PI * (l - RUN)) / RUN_DUR)) / (2 * RUN_DUR));
// image où l'impulsion entre dans la carte i (inverse de easeInOutSine)
const ENTER = [0, 1, 2, 3].map((i) => RUN + (RUN_DUR * Math.acos(1 - (2 * segOf('block', i).a) / SEG.total)) / Math.PI);

/* ─── Registre des arrivées : jamais deux éléments sur la même image ─── */
{
  const g = (l) => START + l;
  STEPS.forEach((step, i) => {
    const P = PLATE[i];
    const name = `s4 ${step.label}`;
    cue(`${name} · carte`, g(P));
    if (i > 0) cue(`${name} · tuile`, g(P + 5));
    if (i > 0) cue(`${name} · icône`, g(P + 7));
    cue(`${name} · titre`, g(P + 9));
    if (i < STEPS.length - 1) cue(`${name} · port`, g(P + 11));
    if (i < STEPS.length - 1) cue(`${name} · trait`, g(P + 12));
    step.sub.split(' ').forEach((_, k) => cue(`${name} · sous-titre ${k + 1}`, g(P + 13 + 4 * k)));
    cue(`${name} · voyant`, g(P + 15));
  });
  ARRIVE.forEach((a, i) => cue(`s4 pulse → ${STEPS[i + 1].label}`, g(a)));
  cue('s4 badge bientôt', g(BADGE));
  cue('s4 badge · texte', g(BADGE + 3));
  cue('s4 impulsion · charge', g(CHARGE));
  cue('s4 impulsion · arrivée', g(LAND));
  PHRASE.split(/[ \n]/).forEach((w, k) => cue(`s4 phrase · ${w}`, g(TITLE + 4 * k)));
  for (let t = FLOW; t < FOLD; t += FLOW_PERIOD) [0, 1, 2].forEach((i) => cue(`s4 flux · trait ${i + 1}`, g(t + 6 * i)));
  FOLD_CARD.forEach((t, i) => cue(`s4 onglet ${STEPS[i].label}`, g(t)));
}

/* ─── Caméra de scène ─── */

/**
 * L'élan qui suit la carte DEMANDE quand elle se déplie (quintique, rapide),
 * puis une dérive lente qui accompagne la chaîne pendant qu'elle se construit
 * et se pose sur le cadre final avant l'impulsion (sinus, ≤ 5 px par image :
 * le texte reste lisible). La phrase arrive caméra posée ; ensuite, une
 * respiration à peine perceptible.
 */
function sceneCam(l) {
  const Q = easeInOutQuint;
  const D = easeInOutSine;
  const fx = moves(l, TILE_CX, [12, 44, CX - TILE_CX, Q]);
  const fy = moves(l, TILE_CY, [12, 44, 150, Q], [44, 150, 340, D]);
  // jusqu'à l'image 492, l'échelle prolonge la plongée de la scène 3 (la tuile partagée)
  let k = moves(l, tileScale(START + l), [12, 44, -0.36, Q], [44, 150, -0.17, D], [190, 300, 0.03, D]);
  k *= 1 + 0.012 * PUNCH.impulse((l - LAND) / PUNCH.frames); // l'impact de l'impulsion
  // au repli, la caméra rejoint celle de la scène 5 : les onglets s'y posent au pixel près
  const b = easeInOutQuint((l - FOLD) / 30);
  if (b <= 0) return { fx, fy, k };
  const c5 = cam5(START + l);
  return { fx: lerp(fx, c5.fx, b), fy: lerp(fy, c5.fy, b), k: lerp(k, c5.k, b) };
}

const mixRect = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t), r: lerp(a.r, b.r, Math.min(1, t)) });

/* ─── Construction ─── */

let halo;
let blocks;
let wires;
let charge;
let burst;
let badge;
let title;

/** Une fois les polices chargées : la largeur des titres, pour les centrer dans les onglets. */
export function layout() {
  for (const b of blocks) b.labelWidth = b.label.offsetWidth;
}

function iconSVG(paths) {
  return `<svg viewBox="0 0 24 24">${paths.map((d) => `<path d="${d}" pathLength="1"/>`).join('')}</svg>`;
}

function wireSVG() {
  const s = svg('svg', { width: 40, height: WIRE_LEN, viewBox: `0 0 40 ${WIRE_LEN}`, class: 's4-wire' });
  svg('path', { d: `M20 ${PORT / 2}V${WIRE_LEN - PORT / 2}`, pathLength: 1, class: 'line' }, s);
  for (const { cls, base, k, sub = 1 } of SPARK)
    for (let j = 0; j < sub; j++) svg('path', { d: `M20 0V${WIRE_LEN}`, class: `spark ${cls}`, 'data-base': base, 'data-k': k, 'data-sub': j }, s);
  return s;
}

function traceSVG() {
  const s = svg('svg', { width: BW + 20, height: BH + 20, viewBox: `-10 -10 ${BW + 20} ${BH + 20}`, class: 's4-trace' });
  const right = `M${BW / 2} 0H${BW - BR}A${BR} ${BR} 0 0 1 ${BW} ${BR}V${BH - BR}A${BR} ${BR} 0 0 1 ${BW - BR} ${BH}H${BW / 2}`;
  const left = `M${BW / 2} 0H${BR}A${BR} ${BR} 0 0 0 0 ${BR}V${BH - BR}A${BR} ${BR} 0 0 0 ${BR} ${BH}H${BW / 2}`;
  for (const { cls, base, k, sub = 1 } of TRAIL)
    for (let j = 0; j < sub; j++) for (const d of [right, left]) svg('path', { d, class: cls, 'data-base': base, 'data-k': k, 'data-sub': j }, s);
  return s;
}

function addGlow(root, color, opts) {
  const g = glow(color, 0, opts);
  root.appendChild(g);
  return g;
}

export function build(root) {
  halo = node(root, 's4-halo');

  blocks = STEPS.map((step, i) => {
    const b = { step };
    b.shadow = node(root, 's4-shadow');
    b.glow = addGlow(root, C.green, { radius: BR });
    b.plate = node(root, 's4-plate');
    b.tileGlow = addGlow(root, C.green, { radius: TILE_R });
    b.tile = node(root, step.soon ? 's4-tile soon' : 's4-tile', iconSVG(step.icon));
    b.paths = [...b.tile.querySelectorAll('path')];
    b.label = node(root, step.soon ? 's4-label soon' : 's4-label');
    b.labelW = words(b.label, step.label);
    b.sub = node(root, 's4-sub');
    b.subW = words(b.sub, step.sub);
    b.dotGlow = addGlow(root, C.green, { shape: 'circle' });
    b.dot = node(root, step.soon ? 's4-dot soon' : 's4-dot');
    if (i > 0) b.portTop = node(root, 's4-port');
    if (i < STEPS.length - 1) b.portBottom = node(root, 's4-port');
    return b;
  });

  wires = WIRE.map((_, i) => {
    const w = { dashed: i === LIT - 1 };
    w.glow = addGlow(root, C.green, { shape: wireSVG() });
    w.core = node(root, w.dashed ? 's4-wirecore dashed' : 's4-wirecore');
    w.core.appendChild(wireSVG());
    w.headGlow = addGlow(root, C.green, { shape: 'circle' });
    w.head = node(root, 's4-head');
    w.ring = node(root, 's4-ring');
    w.flowGlow = addGlow(root, C.green, { shape: 'circle' });
    w.flow = node(root, 's4-head');
    return w;
  });

  for (const b of blocks) {
    b.traceGlow = addGlow(root, C.green, { shape: traceSVG() });
    b.trace = node(root, 's4-tracecore');
    b.trace.appendChild(traceSVG());
  }

  charge = { glow: addGlow(root, C.greenLight, { shape: 'circle' }), dot: node(root, 's4-charge') };
  burst = { glow: addGlow(root, C.green, { shape: 'circle' }), rings: [node(root, 's4-ring big'), node(root, 's4-ring')] };

  badge = node(root, 's4-badge');
  badge.words = words(badge, 'bientôt');

  title = node(root, 's4-title');
  title.words = words(title, PHRASE);
}

/* ─── Image par image ─── */

const seedRect = (i) =>
  i === 0
    ? { x: BX + PAD, y: top(0) + PAD, w: TILE, h: TILE, r: TILE_R }
    : { x: CX - PORT / 2, y: top(i) - PORT / 2, w: PORT, h: PORT, r: PORT / 2 };

function plateRect(i, p) {
  const s = seedRect(i);
  return {
    x: lerp(s.x, BX, p),
    y: lerp(s.y, top(i), p),
    w: lerp(s.w, BW, p),
    h: lerp(s.h, BH, p),
    r: lerp(s.r, BR, Math.min(1, p)),
  };
}

/**
 * Pose chaque couche de la comète : elle finit à la tête (position u) et
 * s'étend derrière sur base + k·vitesse ; drain ∈ [0, 1] la résorbe à l'arrivée.
 */
function setDashes(paths, u, drain, speed, room) {
  for (const p of paths) {
    const len = (Number(p.dataset.base) + Number(p.dataset.k) * speed) * drain;
    const at = u - (Number(p.dataset.sub) * speed) / 16;
    p.style.strokeDasharray = `${len} ${room + STREAK_MAX}`;
    p.style.strokeDashoffset = `${len - at}`;
  }
}

const traceVisible = (u, drain) => drain > 0.002 && u > 0 && u - STREAK_MAX * drain < HALF;

function setTrace(svgRoot, u, drain, speed) {
  const visible = traceVisible(u, drain);
  svgRoot.style.visibility = visible ? '' : 'hidden';
  if (visible) setDashes(svgRoot.querySelectorAll('path'), u, drain, speed, HALF);
}

function setSpark(svgRoot, v, p, speed) {
  draw(svgRoot.querySelector('.line'), p);
  const visible = v > 0 && v - STREAK_MAX < WIRE_LEN;
  const sparks = svgRoot.querySelectorAll('.spark');
  for (const sp of sparks) sp.style.visibility = visible ? '' : 'hidden';
  if (visible) setDashes(sparks, v, 1, speed, WIRE_LEN);
}

export function update(f, stage) {
  const l = f - START;
  const view = stage.view(1, sceneCam(l));
  // l'impulsion : sa position le long de la chaîne, puis sa traîne qui se résorbe dans l'éclat final
  const s = l >= RUN && l < LAND + 12 ? impulseAt(Math.min(l, LAND)) : -1;
  const drain = 1 - anim(l, [LAND, LAND + 12], [0, 1], easeInExpo);
  const speed = impulseSpeed(l);
  const impulseFlare = flash(l, RUN, 4, 34);

  /* halo de scène : la chaîne éclaire son décor à mesure qu'elle s'allume */
  let litSum = 0;
  for (let i = 0; i < LIT; i++) litSum += anim(l, [PLATE[i] + 3, PLATE[i] + 30], [0, 1], easeOutExpo);
  const folding = anim(l, [FOLD, FOLD + 30], [0, 1], easeInOutSine);
  halo.style.opacity = ((0.18 + 0.14 * litSum + 0.45 * impulseFlare + 0.35 * flash(l, LAND, 3, 40)) * (1 - 0.7 * folding)).toFixed(4);
  place(halo, view, { x: CX - 700, y: 760 - 860, w: 1400, h: 1720 });

  blocks.forEach((b, i) => updateBlock(b, i, l, view, s, drain, speed));
  wires.forEach((w, i) => updateWire(w, i, l, view, s, speed));

  /* la charge : un point de lumière au sommet de DEMANDE, qui se scinde en deux */
  {
    const grow = anim(l, [CHARGE, CHARGE + 18], [0, 1], POP);
    const leave = anim(l, [RUN, RUN + 10], [1, 0], easeInExpo);
    const k = grow * leave;
    show(charge.dot, k > 0.002);
    place(charge.dot, view, { x: CX - 9, y: top(0) - 9, w: 18, h: 18, s: k });
    charge.glow.set(1.4 * k + 1.2 * flash(l, RUN, 2, 14));
    place(charge.glow, view, { x: CX - 14, y: top(0) - 14, w: 28, h: 28, s: Math.max(k, 0.6) });
  }

  /* l'arrivée de l'impulsion : un anneau et un éclat sous FACTURE */
  {
    const bx = CX;
    const by = top(3) + BH;
    burst.rings.forEach((ring, k) => {
      const t0 = LAND + 4 * k;
      const r = anim(l, [t0, t0 + 30], [10, k ? 120 : 190], easeOutExpo);
      show(ring, l > t0 && l < t0 + 30);
      ring.style.opacity = anim(l, [t0, t0 + 30], [1, 0], easeOutExpo).toFixed(4);
      place(ring, view, { x: bx - r, y: by - r, w: 2 * r, h: 2 * r });
    });
    burst.glow.set(2.2 * flash(l, LAND, 2, 32));
    place(burst.glow, view, { x: bx - 34, y: by - 22, w: 68, h: 44 });
  }

  /* le badge « bientôt » arrive en dernier, en ressort */
  {
    const gone = anim(l, [FOLD + 1, FOLD + 11], [0, 1], easeInExpo);
    const k = anim(l, [BADGE, BADGE + BADGE_SPRING.frames], [0, 1], BADGE_SPRING) * (1 - gone);
    const rot = 8 * BADGE_SPRING.impulse((l - BADGE) / BADGE_SPRING.frames);
    show(badge, l > BADGE && gone < 1);
    place(badge, view, { x: BX + BW - 172, y: top(4) - 22, w: 140, h: 44, s: k, rot });
    reveal(l, badge.words, BADGE + 3, { dur: 18 });
  }

  /* la phrase */
  place(title, view, { x: 0, y: 1288, w: 1080 });
  reveal(l, title.words, TITLE, { step: 4, dur: 22 });
  conceal(l, title.words, TITLE_OUT, { step: 3, dur: 12, byLine: true });
}

function updateBlock(b, i, l, view, s, drain, speed) {
  const P = PLATE[i];
  const soon = !!b.step.soon;
  const y0 = top(i);

  // l'impulsion qui contourne la carte
  // l'impulsion ne traverse que les étapes allumées ; CHANTIER reste éteint
  const u = s < 0 || soon ? -1 : s - segOf('block', i).a;
  const flare = soon ? 0 : flash(l, ENTER[i], 3, 26) + (i === LIT - 1 ? 1.3 * flash(l, LAND, 3, 40) : 0);

  /* ombre : autre courbe (aucun dépassement), 2 images de retard, elle se pose sous la carte */
  const q = anim(l, [P + 2, P + 26], [0, 1], easeOutExpo);
  const sr = plateRect(i, q);
  show(b.shadow, q > 0.002);
  b.shadow.style.opacity = (0.85 * q).toFixed(4);
  place(b.shadow, view, { x: sr.x + 14, y: sr.y + lerp(70, 30, q), w: Math.max(0, sr.w - 28), h: sr.h });

  /* lueur : la géométrie de la carte 3 images plus tôt ; elle pulse en s'allumant */
  const pg = anim(l - 3, [P, P + 22], [0, 1], PLATE_EASE);
  const gr = plateRect(i, pg);
  const on = anim(l, [P + 3, P + 23], [0, 1], easeOutExpo);
  b.glow.set(soon ? 0.05 * on : 0.46 * on + 0.85 * flash(l, P + 3, 4, 26) + 0.75 * flare);
  place(b.glow, view, { x: gr.x, y: gr.y, w: gr.w, h: gr.h });

  /* carte : naît du port (ou de la tuile pour DEMANDE), dépasse, revient */
  const p = anim(l, [P, P + 22], [0, 1], PLATE_EASE);
  const r = plateRect(i, p);
  show(b.plate, i === 0 || l > P);
  b.plate.style.borderRadius = `${r.r}px`;
  b.plate.style.borderColor = rgba(C.greenLight, Math.min(0.95, 0.08 + (soon ? 0.04 : 0.26) * on + 0.6 * flare));
  place(b.plate, view, { x: r.x, y: r.y, w: r.w, h: r.h });

  /* tuile + icône dessinée au trait */
  const tx = BX + PAD;
  const ty = y0 + PAD;
  let ts = 1;
  let tg = 0;
  let drawn = 1;
  if (i === 0) {
    // la tuile pont : l'icône grise de la scène 3, qui vire au vert en traversant
    const m = anim(l, [0, 12], [0, 1], easeOutExpo);
    b.tile.firstChild.style.stroke = mixColor(C.grey, C.green, m);
    b.tile.style.borderColor = mixColor('#34423c', '#2c7a5e', m);
    b.tile.style.background = `linear-gradient(180deg, ${mixColor('#1c2521', '#19362b', m)} 0%, ${mixColor('#161e1b', '#142820', m)} 100%)`;
    tg = 0.5 * m + 1.1 * flash(l, 2, 3, 26);
  }
  if (i > 0) {
    ts = anim(l, [P + 5, P + 23], [0.6, 1], POP);
    tg = (soon ? 0.04 : 0.5) * anim(l - 3, [P + 5, P + 23], [0, 1], easeOutExpo);
    drawn = anim(l, [P + 7, P + 29], [0, 1], easeOutExpo);
    b.tile.style.opacity = anim(l, [P + 5, P + 9], [0, 1], easeOutExpo).toFixed(4);
  }
  show(b.tile, i === 0 || l > P + 5);
  place(b.tile, view, { x: tx, y: ty, w: TILE, h: TILE, s: ts });
  b.tileGlow.set(tg + 0.6 * flare);
  place(b.tileGlow, view, { x: tx, y: ty, w: TILE, h: TILE, s: i > 0 ? anim(l - 3, [P + 5, P + 23], [0.6, 1], POP) : 1 });
  const n = b.paths.length;
  b.paths.forEach((path, k) => draw(path, (drawn - k * 0.12) / (1 - (n - 1) * 0.12)));

  /* textes */
  place(b.label, view, { x: tx + TILE + 28, y: y0 + LABEL_Y });
  reveal(l, b.labelW, P + 9, { dur: 20 });
  place(b.sub, view, { x: tx + TILE + 28, y: y0 + SUB_Y });
  reveal(l, b.subW, P + 13, { step: 4, dur: 20 });

  /* voyant */
  const dk = anim(l, [P + 15, P + 33], [0, 1], POP);
  show(b.dot, l > P + 15);
  place(b.dot, view, { x: BX + BW - 46, y: y0 + DOT_Y, w: 12, h: 12, s: dk });
  b.dotGlow.set((soon ? 0 : 0.7 * dk) + 1.2 * flare);
  place(b.dotGlow, view, { x: BX + BW - 46, y: y0 + DOT_Y, w: 12, h: 12, s: Math.max(0.01, dk) });

  /* ports */
  if (b.portBottom) {
    const k = anim(l, [P + 11, P + 29], [0, 1], POP);
    show(b.portBottom, l > P + 11);
    place(b.portBottom, view, { x: CX - PORT / 2, y: y0 + BH - PORT / 2, w: PORT, h: PORT, s: k });
  }
  if (b.portTop) {
    const a = ARRIVE[i - 1];
    const k = anim(l, [a, a + 18], [0, 1], POP);
    show(b.portTop, l > a);
    place(b.portTop, view, { x: CX - PORT / 2, y: y0 - PORT / 2, w: PORT, h: PORT, s: k });
  }

  /* le repli : la carte vole jusqu'à son onglet, le titre et la tuile rapetissent avec elle */
  if (l > FOLD) foldBlock(b, i, l, view, soon);

  /* tracé de l'impulsion le long de la bordure */
  setTrace(b.trace.firstChild, u, drain, speed);
  b.traceGlow.each((copy) => setTrace(copy, u, drain, speed));
  b.traceGlow.set(traceVisible(u, drain) ? 1.9 * drain : 0);
  place(b.trace, view, { x: BX - 10, y: y0 - 10, w: BW + 20, h: BH + 20 });
  place(b.traceGlow, view, { x: BX - 10, y: y0 - 10, w: BW + 20, h: BH + 20 });
}

function foldBlock(b, i, l, view, soon) {
  const t0 = FOLD_CARD[i];
  const tab = TABS[i];
  const card = { x: BX, y: top(i), w: BW, h: BH, r: BR };
  const m = anim(l, [t0, t0 + 24], [0, 1], TAB_LAND);
  const mg = anim(l - 3, [t0, t0 + 24], [0, 1], TAB_LAND);
  const mq = anim(l, [t0 + 2, t0 + 28], [0, 1], easeOutExpo);

  const r = mixRect(card, tab, m);
  b.plate.style.borderRadius = `${r.r}px`;
  b.plate.style.borderColor = rgba(C.greenLight, soon ? 0.14 : 0.3);
  place(b.plate, view, r);
  const sr = mixRect(card, tab, mq);
  b.shadow.style.opacity = lerp(0.85, 0.5, mq).toFixed(4);
  place(b.shadow, view, { x: sr.x + lerp(14, 6, mq), y: sr.y + lerp(30, 14, mq), w: Math.max(0, sr.w - lerp(28, 12, mq)), h: sr.h });
  const gr = mixRect(card, tab, mg);
  // en vol, la lueur traîne 3 images derrière la carte : on la baisse pour qu'elle ne se détache pas
  const flying = 4 * Math.min(1, m) * (1 - Math.min(1, m));
  b.glow.set(lerp(soon ? 0.26 : 0.46, soon ? 0.1 : 0.22, mg) * (1 - 0.75 * flying));
  place(b.glow, view, gr);

  // tuile : elle suit la carte et s'efface (sortie easeInExpo) — l'onglet ne garde que le titre
  const gone = anim(l, [t0, t0 + 12], [0, 1], easeInExpo);
  const from = { x: BX + PAD + TILE / 2, y: top(i) + PAD + TILE / 2 };
  const c = { x: lerp(from.x, tab.x + 30, m), y: lerp(from.y, tab.y + tab.h / 2, m) };
  place(b.tile, view, { x: c.x - TILE / 2, y: c.y - TILE / 2, w: TILE, h: TILE, s: Math.max(0.001, lerp(1, 0.5, m) * (1 - gone)) });
  b.tileGlow.set(0.5 * (1 - gone));
  place(b.tileGlow, view, { x: c.x - TILE / 2, y: c.y - TILE / 2, w: TILE, h: TILE, s: Math.max(0.001, 1 - gone) });

  // titre : même mot, même rendu, réduit par transformation et centré dans l'onglet
  const lw = (b.labelWidth ?? 200) * TAB_LABEL;
  place(b.label, view, { x: lerp(BX + PAD + TILE + 28, tab.x + (tab.w - lw) / 2, m), y: lerp(top(i) + LABEL_Y, tab.y + (tab.h - 42 * TAB_LABEL) / 2, m), s: lerp(1, TAB_LABEL, m) });
  conceal(l, b.subW, FOLD + 2 + i, { step: 2, dur: 10 });

  // voyant et ports s'éteignent (sorties easeInExpo)
  const out = 1 - anim(l, [FOLD + i, FOLD + i + 10], [0, 1], easeInExpo);
  place(b.dot, view, { x: BX + BW - 46, y: top(i) + DOT_Y, w: 12, h: 12, s: Math.max(0.001, out) });
  b.dotGlow.set(soon ? 0 : 0.7 * out);
  if (b.portBottom) place(b.portBottom, view, { x: CX - PORT / 2, y: top(i) + BH - PORT / 2, w: PORT, h: PORT, s: Math.max(0.001, out) });
  if (b.portTop) place(b.portTop, view, { x: CX - PORT / 2, y: top(i) - PORT / 2, w: PORT, h: PORT, s: Math.max(0.001, out) });
}

function updateWire(w, i, l, view, s, speed) {
  const t0 = WIRE[i];
  const a = ARRIVE[i];
  // au repli, le trait se rétracte vers le haut (sortie easeInExpo, 10 images)
  const p = anim(l, [t0, t0 + WIRE_DUR], [0, 1], easeOutExpo) * (1 - anim(l, [FOLD + 3 * i, FOLD + 3 * i + 10], [0, 1], easeInExpo));
  const x = CX - 20;
  const y = top(i) + BH;
  if (w.dashed) return dashedWire(w, i, l, view, p, x, y);
  const v = s < 0 ? -1 : s - segOf('wire', i).a;
  const sparkOn = v > 0 && v - STREAK_MAX < WIRE_LEN;

  setSpark(w.core.firstChild, v, p, speed);
  w.glow.each((copy) => setSpark(copy, v, p, speed));
  w.glow.set(0.9 * p * (1 - 0.45 * easeOutExpo((l - a) / 20)) + 1.1 * flash(l, a, 3, 20) + (sparkOn ? 1.4 : 0));
  place(w.core, view, { x, y, w: 40, h: WIRE_LEN });
  place(w.glow, view, { x, y, w: 40, h: WIRE_LEN });

  /* la tête du trait, qui se fond dans le port d'arrivée (sortie easeInExpo, 10 images) */
  const hy = y + PORT / 2 + p * (WIRE_LEN - PORT);
  const hk = anim(l, [a, a + 10], [1, 0], easeInExpo);
  show(w.head, l > t0 && hk > 0.002);
  place(w.head, view, { x: CX - 6, y: hy - 6, w: 12, h: 12, s: hk });
  w.headGlow.set(l > t0 ? 1.2 * hk : 0);
  place(w.headGlow, view, { x: CX - 10, y: hy - 10, w: 20, h: 20 });

  /* le flux : un point qui descend le trait, en cascade d'un trait à l'autre */
  const ph = l - FLOW - 6 * i;
  const cycle = ((ph % FLOW_PERIOD) + FLOW_PERIOD) % FLOW_PERIOD;
  const fk = ph > 0 && l < FOLD && cycle < 16 ? Math.sin((Math.PI * cycle) / 16) : 0;
  const fy = y + PORT / 2 + easeInOutSine(cycle / 16) * (WIRE_LEN - PORT);
  show(w.flow, fk > 0.01);
  w.flow.style.opacity = (0.9 * fk).toFixed(4);
  place(w.flow, view, { x: CX - 4, y: fy - 4, w: 8, h: 8 });
  w.flowGlow.set(0.9 * fk);
  place(w.flowGlow, view, { x: CX - 7, y: fy - 7, w: 14, h: 14 });

  /* le pulse à l'arrivée */
  const rr = anim(l, [a, a + 20], [7, 58], easeOutExpo);
  show(w.ring, l > a && l < a + 20);
  w.ring.style.opacity = anim(l, [a, a + 20], [1, 0], easeOutExpo).toFixed(4);
  place(w.ring, view, { x: CX - rr, y: top(i + 1) - rr, w: 2 * rr, h: 2 * rr });
}

/* Le trait vers CHANTIER : pointillé gris-vert, sans lueur ni flux — rien n'y circule encore. */
function dashedWire(w, i, l, view, p, x, y) {
  const t0 = WIRE[i];
  const a = ARRIVE[i];
  const line = w.core.firstChild.querySelector('.line');
  line.style.visibility = p > 0.001 ? '' : 'hidden';
  line.style.strokeDasharray = '0.07 0.075';
  line.style.strokeDashoffset = '0';
  for (const sp of w.core.firstChild.querySelectorAll('.spark')) sp.style.visibility = 'hidden';
  // il se dessine vers le bas : son masque recule avec la progression
  w.core.style.clipPath = `inset(0 0 ${((1 - p) * 100).toFixed(3)}% 0)`;
  w.glow.set(0);
  place(w.core, view, { x, y, w: 40, h: WIRE_LEN });
  const hy = y + PORT / 2 + p * (WIRE_LEN - PORT);
  const hk = anim(l, [a, a + 10], [1, 0], easeInExpo);
  w.head.style.background = '#6f8f82';
  show(w.head, l > t0 && hk > 0.002);
  place(w.head, view, { x: CX - 5, y: hy - 5, w: 10, h: 10, s: hk });
  w.headGlow.set(0);
  show(w.flow, false);
  w.flowGlow.set(0);
  const rr = anim(l, [a, a + 20], [7, 46], easeOutExpo);
  w.ring.style.borderColor = '#5f7f72';
  show(w.ring, l > a && l < a + 20);
  w.ring.style.opacity = anim(l, [a, a + 20], [0.8, 0], easeOutExpo).toFixed(4);
  place(w.ring, view, { x: CX - rr, y: top(i + 1) - rr, w: 2 * rr, h: 2 * rr });
}
