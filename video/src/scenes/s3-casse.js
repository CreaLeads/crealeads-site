/**
 * Scène 3 — images 330 → 480 : ce qui casse aujourd'hui.
 *
 * Trois lignes qui s'empilent, chacune avec son icône dessinée au trait. La
 * troisième passe brièvement au rouge — le seul rouge de la vidéo — puis
 * retombe dans le gris. Puis la caméra plonge dans l'icône de la première
 * ligne : c'est elle qui devient la tuile DEMANDE.
 */
import { anim, flash, cue, backOut, easeOutExpo, easeInOutQuint, glow, lerp, mixColor, rgba } from '../motion.js';
import { C, node, place, show, words, reveal, draw, wordStarts } from '../kit.js';
import { DIVE, tileScale, panToTile, contentScale, GREY_TILE } from './zoom34.js';

export const START = 330;
export const END = 480;
export const PRE = 24; // descend du haut pendant le balayage
export const POST = 8; // le reste de la scène finit de passer derrière la caméra
// passage rapide : la scène qui passe derrière la caméra
export const BLUR = [[454, 486, 16]];

const TILE = 84;
const TX = 104;
const TEXT_X = 228;
const ITEM_Y = [640, 900, 1160];
const LINE_H = 68;

const ITEMS = [
  {
    a: 'Un numéro',
    b: 'jamais rappelé',
    // le même téléphone que la tuile DEMANDE : c'est elle qui traversera la caméra
    icon: ['M6.6 3.5h2.6l1.6 4.2-2 1.5a11 11 0 0 0 6 6l1.5-2 4.2 1.6v2.6a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z', 'M15 3.5a5.5 5.5 0 0 1 5.5 5.5', 'M15 6.8a2.2 2.2 0 0 1 2.2 2.2'],
    at: 334,
  },
  {
    a: 'Un devis parti,',
    b: 'jamais relancé',
    icon: ['M7 3h7l4.5 4.5V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z', 'M14 3v4.5h4.5', 'M9 12h6.5', 'M9 15.5h4'],
    at: 358,
  },
  {
    a: 'Une campagne à l’arrêt',
    b: 'pendant six jours',
    icon: ['M3 10.5v3a1 1 0 0 0 1 1h2.5l7 4.5V5l-7 4.5H4a1 1 0 0 0-1 1z', 'M17.5 9v6', 'M20.5 9v6'],
    at: 386,
  },
];
const RED = 434; // la troisième ligne passe au rouge, brièvement

const POP = backOut(1.7);
const P1 = { x: TX + TILE / 2, y: ITEM_Y[0] + 14 + TILE / 2 }; // centre de la tuile qui deviendra DEMANDE
const F0 = { x: 540, y: 976 };

{
  for (const it of ITEMS) {
    cue(`s3 tuile · ${it.a}`, it.at);
    cue(`s3 icône · ${it.a}`, it.at + 2);
    wordStarts(`${it.a} ${it.b}`, it.at + 6).forEach((f, k) => cue(`s3 ${`${it.a} ${it.b}`.split(' ')[k]}`, f));
  }
  cue('s3 rouge', RED);
}

let items;

export function build(root) {
  items = ITEMS.map((it, i) => {
    const el = {};
    el.shadow = node(root, 's3-shadow');
    el.glow = glow(C.grey, 0, { radius: 22 });
    root.appendChild(el.glow);
    if (i === 2) {
      el.red = glow(C.red, 0, { radius: 22 });
      root.appendChild(el.red);
    }
    el.tile = node(root, 's4-tile', `<svg viewBox="0 0 24 24">${it.icon.map((d) => `<path d="${d}" pathLength="1"/>`).join('')}</svg>`);
    el.tile.style.borderColor = GREY_TILE.border;
    el.tile.style.background = `linear-gradient(180deg, ${GREY_TILE.top} 0%, ${GREY_TILE.bottom} 100%)`;
    el.tile.firstChild.style.stroke = C.grey;
    el.paths = [...el.tile.querySelectorAll('path')];
    el.a = node(root, 's3-line strong');
    el.b = node(root, 's3-line');
    el.words = [...words(el.a, it.a), ...words(el.b, it.b)];
    return el;
  });
}

function cams(f) {
  const pan = panToTile(f);
  const fx = lerp(F0.x, P1.x, pan);
  const fy = lerp(F0.y, P1.y, pan);
  return { content: { fx, fy, k: contentScale(f) }, tile: { fx, fy, k: tileScale(f) } };
}

export function update(f, stage) {
  const cam = cams(f);
  const view = stage.view(1, cam.content);
  const tileView = stage.view(1, cam.tile);

  // le rouge : monte vite, tient un instant, retombe dans le gris
  const red = anim(f, [RED, RED + 6], [0, 1], easeOutExpo) * (1 - anim(f, [RED + 12, RED + 28], [0, 1], easeInOutQuint));
  const dimmed = anim(f, [RED + 12, RED + 28], [0, 1], easeInOutQuint);

  ITEMS.forEach((it, i) => {
    const el = items[i];
    const y = ITEM_Y[i];
    const ty = y + 14;
    // la ligne s'empile : elle monte de 40 px en se posant (backOut)
    const rise = anim(f, [it.at, it.at + 20], [40, 0], POP);
    const s = anim(f, [it.at, it.at + 18], [0.6, 1], POP);
    const v = i === 0 ? tileView : view;
    // la tuile de la ligne 1 passe le relais à la scène 4
    const handedOff = i === 0 && f >= DIVE.handoff;
    show(el.tile, f > it.at && !handedOff);
    el.tile.style.opacity = anim(f, [it.at, it.at + 4], [0, 1], easeOutExpo).toFixed(4);
    place(el.tile, v, { x: TX, y: ty + rise, w: TILE, h: TILE, s });
    const n = el.paths.length;
    const drawn = anim(f, [it.at + 2, it.at + 24], [0, 1], easeOutExpo);
    el.paths.forEach((p, k) => draw(p, (drawn - k * 0.15) / (1 - (n - 1) * 0.15)));

    // ombre (autre courbe, 2 images de retard) et lueur (3 images de retard)
    const q = anim(f, [it.at + 2, it.at + 24], [0, 1], easeOutExpo);
    show(el.shadow, q > 0.002 && !handedOff);
    el.shadow.style.opacity = (0.8 * q).toFixed(4);
    place(el.shadow, v, { x: TX + 6, y: ty + lerp(60, 18, q), w: TILE - 12, h: TILE });
    el.glow.set(handedOff ? 0 : 0.18 * anim(f - 3, [it.at, it.at + 18], [0, 1], easeOutExpo) + 0.5 * flash(f, it.at + 3, 4, 20));
    place(el.glow, v, { x: TX, y: ty + rise, w: TILE, h: TILE, s: anim(f - 3, [it.at, it.at + 18], [0.6, 1], POP) });

    // le texte, mot par mot
    place(el.a, view, { x: TEXT_X, y: y + rise * 0.6 });
    place(el.b, view, { x: TEXT_X, y: y + LINE_H + rise * 0.6 });
    reveal(f, el.words, it.at + 6, { step: 4, dur: 20 });

    if (i === 2) {
      // le seul rouge de la vidéo : tuile, icône, texte — puis tout retombe au gris
      const ink = red > 0 ? mixColor(C.grey, C.red, red) : C.grey;
      el.tile.firstChild.style.stroke = ink;
      el.tile.style.borderColor = mixColor(GREY_TILE.border, C.red, red);
      el.a.style.color = red > 0 ? mixColor(C.white, C.red, red) : mixColor(C.white, C.grey, dimmed);
      el.b.style.color = red > 0 ? mixColor(C.grey, C.red, red) : C.grey;
      el.red.set(1.1 * red);
      place(el.red, view, { x: TX, y: ty, w: TILE, h: TILE });
    }
  });
}
