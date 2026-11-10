/**
 * Scène 5 — images 760 → 950 : le produit.
 *
 * La chaîne de la scène 4 se replie en barre d'onglets (c'est la scène 4 qui
 * plie ses cartes jusqu'aux rectangles TABS) ; la fenêtre du tableau de bord
 * naît autour d'elle. Deux compteurs montent chiffre par chiffre — des demandes
 * reçues et un délai de réponse, rien d'autre : CreaLeads ne signe pas les
 * chantiers. Trois contacts glissent depuis le bas avec leur état, et en bas à
 * droite, petit mais lisible : « données de démonstration ».
 */
import { anim, moves, flash, cue, backOut, backOutFor, easeOutExpo, easeInOutSine, glow, lerp, rgba } from '../motion.js';
import { C, node, svg, place, show, words, reveal, draw, wordStarts } from '../kit.js';
import { toScreen } from '../stage.js';

export const START = 760;
export const END = 950;
export const POST = 6; // jusqu'à ce que le cercle de la scène 6 ait tout couvert
// passages rapides : les chiffres qui roulent, le cercle vers la scène 6
export const BLUR = [[818, 866, 16], [926, 958, 16]];

/* ─── Mise en page (monde = écran, à la caméra près) ─── */
// la caméra globale zoome jusqu'à 1,06 en fin de film : la fenêtre garde ~60 px de marge
export const WIN = { x: 90, y: 356, w: 900, h: 940, r: 40 };
export const TABS = [0, 1, 2, 3, 4].map((i) => ({ x: 120 + i * 170, y: 452, w: 160, h: 64, r: 18 }));
const KPI = [
  { x: 120, y: 544, w: 412, h: 210, value: '43', unit: '', label: 'demandes' },
  { x: 548, y: 544, w: 412, h: 210, value: '2', unit: 'min', label: 'de délai de réponse' },
];
const ROWS = [
  { name: 'Julien M.', city: 'Vincennes', job: '· Salle de bains', tag: 'RDV mardi 14h', kind: 'rdv' },
  { name: 'Sophie L.', city: 'Meaux', job: '· Terrasse béton', tag: 'Devis envoyé', kind: 'sent' },
  { name: 'Karim B.', city: 'Argenteuil', job: '· Façade', tag: 'Relance J+7', kind: 'relance' },
];
const row = (j) => ({ x: 120, y: 832 + j * 128, w: 840, h: 112 });

/* ─── Partition ─── */
const WINDOW = 782;
const DOTS = [796, 799, 802];
const WTITLE = 806;
const DIVIDER = 809;
const KPI_IN = [812, 816];
const DIGITS = [[820, 823], [826]];
const UNIT = 829; // « min »
const KPI_LABEL = [834, 838];
const SECTION = 852;
const ROW_IN = [858, 863, 868]; // 5 images d'écart
const NAME = [861, 866, 871];
const DETAIL = [
  [865, 869],
  [870, 874],
  [875, 879],
];
const TAG = [872, 877, 882];
const TAG_TEXT = [876, 880, 885];
const DEMO = 896;
export const WIPE = { start: 926, end: 956 }; // cercle depuis l'épingle de Vincennes

const POP = backOut(1.7);
const LAND = backOutFor(0.03);

{
  cue('s5 fenêtre', WINDOW);
  DOTS.forEach((f, i) => cue(`s5 pastille ${i + 1}`, f));
  cue('s5 titre de fenêtre', WTITLE);
  cue('s5 filet', DIVIDER);
  KPI_IN.forEach((f, i) => cue(`s5 compteur ${KPI[i].label}`, f));
  DIGITS.flat().forEach((f, i) => cue(`s5 chiffre ${i + 1}`, f));
  cue('s5 « min »', UNIT);
  KPI_LABEL.forEach((f, i) => KPI[i].label.split(' ').forEach((w, k) => cue(`s5 « ${w} » (${i + 1})`, f + 4 * k)));
  cue('s5 « Derniers contacts »', SECTION);
  ROWS.forEach((r, j) => {
    cue(`s5 contact ${j + 1}`, ROW_IN[j]);
    cue(`s5 contact ${j + 1} · nom`, NAME[j]);
    DETAIL[j].forEach((f, k) => cue(`s5 contact ${j + 1} · détail ${k + 1}`, f));
    cue(`s5 contact ${j + 1} · étiquette`, TAG[j]);
    cue(`s5 contact ${j + 1} · étiquette texte`, TAG_TEXT[j]);
  });
  wordStarts('données de démonstration', DEMO).forEach((f, k) => cue(`s5 démo ${k + 1}`, f));
}

/** La caméra de la scène : à peine une dérive. La scène 4 s'y raccorde pour plier ses cartes. */
export function cam5(f) {
  return { fx: 540, fy: moves(f, 852, [START, END + 40, 30, easeInOutSine]), k: moves(f, 1, [START, END + 40, 0.02, easeInOutSine]) };
}

/** Où se trouve l'épingle de Vincennes à l'écran : le cercle de la scène 6 s'ouvre de là. */
export function pinAt(f) {
  const r = row(0);
  return toScreen(cam5(f), r.x + 112, r.y + 76);
}

let win;
let dots;
let wtitle;
let divider;
let kpis;
let section;
let rows;
let demo;

const PIN = 'M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z M12 7.6a2.4 2.4 0 1 0 0 4.8a2.4 2.4 0 1 0 0-4.8z';
const USER = ['M12 3.5a4 4 0 1 0 0 8a4 4 0 1 0 0-8z', 'M4.5 20.5c1.2-3.6 4.1-5.5 7.5-5.5s6.3 1.9 7.5 5.5'];

function numberHTML(value, unit) {
  const strip = `<span class="dstrip"><i></i>${'0123456789'.repeat(2).split('').map((d) => `<i>${d}</i>`).join('')}</span>`;
  const digits = [...value].map((ch) => `<span class="dcol" data-d="${ch}">${strip}</span>`).join('');
  return unit ? `${digits}<span class="dunit"></span>` : digits;
}

export function build(root) {
  win = { shadow: node(root, 's5-shadow'), glow: glow(C.green, 0, { radius: WIN.r }) };
  root.appendChild(win.glow);
  win.el = node(root, 's5-window');

  dots = DOTS.map(() => node(root, 's5-dot'));
  wtitle = node(root, 's5-wtitle');
  wtitle.words = words(wtitle, 'Tableau de bord');
  divider = node(root, 's5-divider', '<svg viewBox="0 0 880 4"><path d="M0 2H880" pathLength="1"/></svg>');

  kpis = KPI.map((k) => {
    const el = { shadow: node(root, 's5-shadow small'), glow: glow(C.green, 0, { radius: 26 }) };
    root.appendChild(el.glow);
    el.tile = node(root, 's5-kpi');
    el.num = node(root, 's5-num', numberHTML(k.value, k.unit));
    el.cols = [...el.num.querySelectorAll('.dcol')];
    const unit = el.num.querySelector('.dunit');
    el.unit = unit ? words(unit, k.unit) : [];
    el.label = node(root, 's5-kpi-label');
    el.labelW = words(el.label, k.label);
    return el;
  });

  section = node(root, 's5-section');
  section.words = words(section, 'Derniers contacts');

  rows = ROWS.map((r) => {
    const el = { shadow: node(root, 's5-shadow row') };
    el.tile = node(root, 's5-row');
    el.avatar = node(root, 's5-avatar', `<svg viewBox="0 0 24 24">${USER.map((d) => `<path d="${d}" pathLength="1"/>`).join('')}</svg>`);
    el.name = node(root, 's5-name');
    el.nameW = words(el.name, r.name);
    el.pin = node(root, 's5-pin', `<svg viewBox="0 0 24 24"><path d="${PIN}"/></svg>`);
    el.detail = node(root, 's5-detail');
    el.detailW = words(el.detail, `${r.city} ${r.job}`);
    el.tagGlow = glow(C.green, 0, { radius: 22 });
    root.appendChild(el.tagGlow);
    el.tag = node(root, `s5-tag ${r.kind}`);
    el.tagW = words(el.tag, r.tag);
    return el;
  });

  demo = node(root, 's5-demo');
  demo.words = words(demo, 'données de démonstration');
}

export function layout() {
  // les étiquettes ont la largeur de leur texte : on la mesure une fois les polices là
  for (const el of rows) {
    el.tag.style.width = '';
    el.tagWidth = el.tag.offsetWidth;
  }
  demo.style.width = '';
  demo.width = demo.offsetWidth;
}

export function update(f, stage) {
  const view = stage.view(1, cam5(f));

  /* la fenêtre naît de la barre d'onglets (la chaîne repliée) */
  const seed = { x: TABS[0].x - 12, y: TABS[0].y - 12, w: TABS[3].x + TABS[3].w - TABS[0].x + 24, h: TABS[0].h + 24, r: 26 };
  const at = (p) => ({
    x: lerp(seed.x, WIN.x, p),
    y: lerp(seed.y, WIN.y, p),
    w: lerp(seed.w, WIN.w, p),
    h: lerp(seed.h, WIN.h, p),
    r: lerp(seed.r, WIN.r, Math.min(1, p)),
  });
  const p = anim(f, [WINDOW, WINDOW + 24], [0, 1], LAND);
  const wr = at(p);
  show(win.el, f > WINDOW);
  win.el.style.borderRadius = `${wr.r}px`;
  place(win.el, view, wr);
  const q = anim(f, [WINDOW + 2, WINDOW + 28], [0, 1], easeOutExpo);
  const sr = at(q);
  show(win.shadow, q > 0.002);
  win.shadow.style.opacity = (0.9 * q).toFixed(4);
  place(win.shadow, view, { x: sr.x + 30, y: sr.y + lerp(90, 50, q), w: sr.w - 60, h: sr.h });
  const gr = at(anim(f - 3, [WINDOW, WINDOW + 24], [0, 1], LAND));
  win.glow.set(f > WINDOW ? 0.22 * anim(f, [WINDOW + 3, WINDOW + 23], [0, 1], easeOutExpo) + 0.55 * flash(f, WINDOW + 3, 4, 26) : 0);
  place(win.glow, view, gr);

  /* en-tête : trois pastilles, le titre, un filet */
  dots.forEach((d, i) => {
    const k = anim(f, [DOTS[i], DOTS[i] + 18], [0, 1], POP);
    show(d, f > DOTS[i]);
    place(d, view, { x: WIN.x + 38 + i * 24 - 7, y: WIN.y + 35 - 7, w: 14, h: 14, s: k });
  });
  place(wtitle, view, { x: WIN.x, y: WIN.y + 22, w: WIN.w });
  reveal(f, wtitle.words, WTITLE, { dur: 20 });
  place(divider, view, { x: WIN.x + 30, y: WIN.y + 68, w: WIN.w - 60, h: 4 });
  draw(divider.querySelector('path'), anim(f, [DIVIDER, DIVIDER + 22], [0, 1], easeOutExpo));

  /* compteurs */
  KPI.forEach((k, i) => {
    const el = kpis[i];
    const t0 = KPI_IN[i];
    const s = anim(f, [t0, t0 + 20], [0.9, 1], POP);
    const rise = anim(f, [t0, t0 + 20], [36, 0], POP);
    const on = f > t0;
    show(el.tile, on);
    el.tile.style.opacity = anim(f, [t0, t0 + 4], [0, 1], easeOutExpo).toFixed(4);
    place(el.tile, view, { x: k.x, y: k.y + rise, w: k.w, h: k.h, s });
    const sq = anim(f, [t0 + 2, t0 + 24], [0, 1], easeOutExpo);
    show(el.shadow, sq > 0.002);
    el.shadow.style.opacity = (0.8 * sq).toFixed(4);
    place(el.shadow, view, { x: k.x + 16, y: k.y + lerp(60, 26, sq), w: k.w - 32, h: k.h });
    el.glow.set(on ? 0.14 * anim(f, [t0 + 3, t0 + 23], [0, 1], easeOutExpo) + 0.45 * flash(f, t0 + 3, 4, 22) : 0);
    place(el.glow, view, { x: k.x, y: k.y + anim(f - 3, [t0, t0 + 20], [36, 0], POP), w: k.w, h: k.h, s: anim(f - 3, [t0, t0 + 20], [0.9, 1], POP) });

    // chiffre par chiffre : chaque colonne monte dans sa fenêtre et fait un tour avant de se poser
    place(el.num, view, { x: k.x + 36, y: k.y + 40 + rise });
    el.cols.forEach((col, c) => {
      const d = Number(col.dataset.d);
      const t = DIGITS[i][c];
      const pos = anim(f, [t, t + 26], [0, 11 + d], easeOutExpo);
      col.firstChild.style.transform = `translateY(${-pos}em)`;
    });
    if (el.unit.length) reveal(f, el.unit, UNIT, { dur: 20 });
    place(el.label, view, { x: k.x + 38, y: k.y + 140 + rise });
    reveal(f, el.labelW, KPI_LABEL[i], { step: 4, dur: 20 });
  });

  /* les derniers contacts glissent depuis le bas, 5 images d'écart */
  place(section, view, { x: 124, y: 790 });
  reveal(f, section.words, SECTION, { dur: 20 });
  ROWS.forEach((r, j) => {
    const el = rows[j];
    const g = row(j);
    const t0 = ROW_IN[j];
    const rise = anim(f, [t0, t0 + 22], [140, 0], LAND);
    const on = f > t0;
    for (const e of [el.tile, el.avatar, el.pin]) show(e, on);
    el.tile.style.opacity = anim(f, [t0, t0 + 4], [0, 1], easeOutExpo).toFixed(4);
    place(el.tile, view, { x: g.x, y: g.y + rise, w: g.w, h: g.h });
    const sq = anim(f, [t0 + 2, t0 + 26], [0, 1], easeOutExpo);
    show(el.shadow, sq > 0.002);
    el.shadow.style.opacity = (0.7 * sq).toFixed(4);
    place(el.shadow, view, { x: g.x + 20, y: g.y + lerp(170, 18, sq), w: g.w - 40, h: g.h });

    place(el.avatar, view, { x: g.x + 24, y: g.y + 26 + rise, w: 60, h: 60 });
    el.avatar.querySelectorAll('path').forEach((pp, k) => draw(pp, anim(f, [t0 + 2 + 3 * k, t0 + 22 + 3 * k], [0, 1], easeOutExpo)));
    place(el.name, view, { x: g.x + 108, y: g.y + 18 + rise });
    reveal(f, el.nameW, NAME[j], { dur: 20 });
    place(el.pin, view, { x: g.x + 104, y: g.y + 62 + rise, w: 24, h: 24 });
    place(el.detail, view, { x: g.x + 132, y: g.y + 62 + rise });
    reveal(f, el.detailW, DETAIL[j], { dur: 20 });

    // l'étiquette colorée, en backOut
    const tk = anim(f, [TAG[j], TAG[j] + 20], [0.6, 1], POP);
    const tw = el.tagWidth ?? 160;
    show(el.tag, f > TAG[j]);
    el.tag.style.opacity = anim(f, [TAG[j], TAG[j] + 4], [0, 1], easeOutExpo).toFixed(4);
    const tagGeo = { x: g.x + g.w - 24 - tw, y: g.y + 34 + rise, w: tw, h: 44, s: tk };
    place(el.tag, view, tagGeo);
    reveal(f, el.tagW, TAG_TEXT[j], { dur: 18 });
    const hot = r.kind === 'rdv';
    el.tagGlow.set(f > TAG[j] ? (hot ? 0.4 : 0.12) * anim(f - 3, [TAG[j], TAG[j] + 20], [0, 1], easeOutExpo) + (hot ? 0.8 : 0.3) * flash(f, TAG[j] + 3, 4, 22) : 0);
    place(el.tagGlow, view, { ...tagGeo, s: anim(f - 3, [TAG[j], TAG[j] + 20], [0.6, 1], POP) });
  });

  /* en bas à droite, petit et discret */
  place(demo, view, { x: WIN.x + WIN.w - 34 - (demo.width ?? 300), y: WIN.y + WIN.h - 58 });
  reveal(f, demo.words, DEMO, { step: 4, dur: 20 });
}
