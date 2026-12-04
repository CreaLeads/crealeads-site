/**
 * Scène 2 — images 150 → 330 : le téléphone.
 *
 * Un téléphone au centre, écran noir. Il vibre trois fois, espacées (rotation
 * ±1,5° amortie en ressort). À chaque vibration, une pastille d'appel manqué
 * apparaît, s'allume un instant, puis s'éteint dans le gris. À la troisième,
 * trois pastilles grises restent là, immobiles. « Trois demandes. Vous êtes
 * sur un toit. » Puis les pastilles tombent une par une, la dernière d'abord.
 */
import { anim, flash, cue, backOut, spring, easeOutExpo, easeInExpo, easeInOutSine, moves, glow, lerp, mixColor, rgba } from '../motion.js';
import { C, node, svg, place, show, words, reveal, conceal, draw, wordStarts } from '../kit.js';

export const START = 150;
export const END = 330;
export const PRE = 28; // visible dans le cercle qui s'ouvre depuis la scène 1

/* ─── Géométrie ─── */
const PHONE = { cx: 540, cy: 880, w: 330, h: 676, rot: -3 };
const SCREEN = { x: PHONE.cx - PHONE.w / 2 + 12, y: PHONE.cy - PHONE.h / 2 + 12, w: PHONE.w - 24 };
const PILL = { w: 282, h: 78, gap: 14, top: 150 }; // dans l'écran

/* ─── Partition ─── */
const PHONE_IN = 152;
const BUZZ = [172, 198, 224]; // trois vibrations, 26 images d'écart
const PILL_IN = BUZZ.map((b) => b + 2);
const PILL_TEXT = BUZZ.map((b) => b + 5);
const TEXT = 240;
const TEXT_OUT = 290;
const FALL = [296, 300, 304]; // la troisième pastille tombe la première
export const WIPE = { start: 306, end: 330 }; // balayage vers le bas : la scène 3 descend du haut
// passages rapides : l'arrivée du téléphone, ses vibrations, la chute des pastilles et le balayage
export const BLUR = [[150, 176, 8], [172, 184, 16], [198, 210, 16], [224, 236, 16], [290, 332, 16]];

const LINE = 'Trois demandes.\nVous êtes sur un toit.';
const POP = backOut(1.7);
const BUZZ_SPRING = spring(1, 7800, 16); // ~14 Hz, s'éteint en une demi-seconde
const CALL = 'M6.6 3.5h2.6l1.6 4.2-2 1.5a11 11 0 0 0 6 6l1.5-2 4.2 1.6v2.6a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z';

{
  cue('s2 téléphone', PHONE_IN);
  BUZZ.forEach((b, i) => cue(`s2 vibration ${i + 1}`, b));
  PILL_IN.forEach((f, i) => cue(`s2 pastille ${i + 1}`, f));
  PILL_TEXT.forEach((f, i) => cue(`s2 pastille ${i + 1} · texte`, f));
  wordStarts(LINE, TEXT).forEach((f, k) => cue(`s2 phrase · ${LINE.split(/[ \n]/)[k]}`, f));
}

let halo;
let phone;
let pills;
let title;

export function build(root) {
  halo = node(root, 's2-halo');
  phone = { shadow: node(root, 's2-phone-shadow'), glow: glow(C.greenLight, 0, { radius: 54 }) };
  root.appendChild(phone.glow);
  phone.el = node(root, 's2-phone big', '<div class="screen"><div class="island"></div></div><i class="btn a"></i><i class="btn b"></i><i class="btn c"></i>');
  // les ondes de vibration, deux arcs de chaque côté
  phone.waves = node(root, 's2-waves');
  const w = svg('svg', { viewBox: '-220 -60 440 120' }, phone.waves);
  for (const side of [-1, 1]) {
    for (const k of [0, 1]) {
      const x = side * (196 + k * 16);
      svg('path', { d: `M${x} -${28 + k * 14}Q${x + side * (13 + k * 4)} 0 ${x} ${28 + k * 14}`, pathLength: 1, 'data-k': k }, w);
    }
  }
  pills = BUZZ.map(() => {
    const p = { glow: glow(C.green, 0, { radius: 22 }) };
    root.appendChild(p.glow);
    p.el = node(root, 's2-pill', `<span class="ico"><svg viewBox="0 0 24 24"><path d="${CALL}"/></svg></span>`);
    p.text = document.createElement('span');
    p.text.className = 'txt';
    p.el.appendChild(p.text);
    p.words = words(p.text, 'Appel manqué');
    return p;
  });
  title = node(root, 's2-title');
  title.words = words(title, LINE);
}

function cam(f) {
  const fy = moves(f, 900, [START - 30, END, 40, easeInOutSine]);
  const k = moves(f, 1, [START - 30, END, 0.05, easeInOutSine]);
  return { fx: 540, fy, k };
}

export function update(f, stage) {
  const view = stage.view(1, cam(f));

  halo.style.opacity = (0.8 * anim(f, [PHONE_IN, PHONE_IN + 40], [0, 1], easeInOutSine)).toFixed(4);
  place(halo, view, { x: 540 - 700, y: PHONE.cy - 700, w: 1400, h: 1400 });

  /* le téléphone : monte du bas, se pose, vibre trois fois, écran noir */
  const enter = anim(f, [PHONE_IN, PHONE_IN + 24], [0, 1], POP);
  let buzz = 0;
  for (const b of BUZZ) buzz += BUZZ_SPRING.impulse((f - b) / BUZZ_SPRING.frames);
  const rot = PHONE.rot + lerp(-12, 0, enter) + 1.5 * buzz;
  const dx = lerp(80, 0, enter) + 3 * buzz;
  const dy = lerp(900, 0, enter);
  const px = PHONE.cx - PHONE.w / 2 + dx;
  const py = PHONE.cy - PHONE.h / 2 + dy;
  show(phone.el, f > PHONE_IN);
  place(phone.el, view, { x: px, y: py, w: PHONE.w, h: PHONE.h, rot });
  // l'ombre suit avec une autre courbe et vibre à peine
  const sq = anim(f, [PHONE_IN + 2, PHONE_IN + 28], [0, 1], easeOutExpo);
  show(phone.shadow, sq > 0.002);
  phone.shadow.style.opacity = (0.85 * sq).toFixed(4);
  place(phone.shadow, view, { x: PHONE.cx - PHONE.w / 2 + 30 + buzz, y: PHONE.cy - PHONE.h / 2 + lerp(980, 54, sq), w: PHONE.w - 20, h: PHONE.h, rot: PHONE.rot + 0.3 * buzz });
  // la lueur du bord, 3 images après le téléphone ; elle pulse à chaque vibration
  const g = anim(f - 3, [PHONE_IN, PHONE_IN + 24], [0, 1], POP);
  phone.glow.set(f > PHONE_IN ? 0.28 * g + 0.6 * flash(f, PHONE_IN + 3, 4, 22) + BUZZ.reduce((a, b) => a + 0.5 * flash(f, b + 3, 3, 16), 0) : 0);
  place(phone.glow, view, { x: px, y: py, w: PHONE.w, h: PHONE.h, rot });

  // les ondes : se dessinent et s'écartent pendant chaque vibration
  let wave = 0;
  let waveP = 0;
  for (const b of BUZZ) {
    if (f > b && f < b + 16) {
      waveP = anim(f, [b, b + 10], [0, 1], easeOutExpo);
      wave = 1 - anim(f, [b + 6, b + 16], [0, 1], easeInExpo);
    }
  }
  show(phone.waves, wave > 0.01);
  phone.waves.style.opacity = wave.toFixed(4);
  place(phone.waves, view, { x: PHONE.cx - 220 + dx, y: PHONE.cy - 260, w: 440, h: 120, rot, s: 1 + 0.12 * waveP });
  phone.waves.querySelectorAll('path').forEach((p) => draw(p, waveP * (1.15 - 0.15 * Number(p.dataset.k))));

  /* les pastilles : une par vibration ; elle s'allume, puis s'éteint dans le gris */
  pills.forEach((p, i) => {
    const t0 = PILL_IN[i];
    const s = anim(f, [t0, t0 + 18], [0.7, 1], POP);
    const rise = anim(f, [t0, t0 + 18], [24, 0], POP);
    const out = anim(f, [FALL[2 - i], FALL[2 - i] + 12], [0, 1], easeInExpo); // ordre inverse
    const lit = flash(f, t0 + 2, 3, 16); // le bref vert de l'arrivée, puis le gris
    const on = f > t0 && out < 1;
    show(p.el, on);
    p.el.style.opacity = anim(f, [t0, t0 + 4], [0, 1], easeOutExpo).toFixed(4);
    p.el.style.borderColor = rgba(C.greenLight, 0.1 + 0.45 * lit);
    p.el.querySelector('.ico').style.background = mixColor('#26312d', '#1f6b52', lit);
    p.el.querySelector('.ico svg').style.fill = mixColor(C.grey, C.greenLight, lit);
    const x = SCREEN.x + (SCREEN.w - PILL.w) / 2 + dx;
    const y = SCREEN.y + PILL.top + i * (PILL.h + PILL.gap) + dy + rise + out * 1300;
    place(p.el, view, { x, y, w: PILL.w, h: PILL.h, s, rot: rot + out * (i - 1) * 14 });
    reveal(f, p.words, PILL_TEXT[i], { dur: 18 });
    // la lueur de la pastille arrive 3 images après elle, et s'éteint avec elle
    p.glow.set(on ? 0.9 * flash(f, t0 + 3, 4, 18) : 0);
    place(p.glow, view, { x, y, w: PILL.w, h: PILL.h, s: anim(f - 3, [t0, t0 + 18], [0.7, 1], POP) });
  });

  /* la phrase */
  place(title, view, { x: 0, y: 1330, w: 1080 });
  reveal(f, title.words, TEXT, { step: 4, dur: 22 });
  conceal(f, title.words, TEXT_OUT, { step: 3, dur: 12, byLine: true });
}
