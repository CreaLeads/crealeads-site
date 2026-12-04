/**
 * kit.js — briques de mise en scène communes : nœuds posés dans le monde,
 * texte révélé par masque, tracés qui se dessinent.
 */
import { anim, easeOutExpo, easeInExpo } from './motion.js';

export const C = {
  bg: '#0A0F0D',
  raised: '#121A17',
  green: '#40CE9B',
  greenLight: '#A6EBD0',
  white: '#F2F6F4',
  grey: '#7D8F87',
  red: '#DC5B4A',
};

const SVGNS = 'http://www.w3.org/2000/svg';

/** Un nœud du monde : absolu, origine en haut à gauche, posé par place(). */
export function node(parent, cls = '', html = '') {
  const el = document.createElement('div');
  el.className = `n ${cls}`.trim();
  if (html) el.innerHTML = html;
  parent.appendChild(el);
  return el;
}

export function svg(tag, attrs = {}, parent = null) {
  const el = document.createElementNS(SVGNS, tag);
  for (const k in attrs) el.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(el);
  return el;
}

/**
 * Pose un nœud. Les nœuds d'une scène sont tous frères — aucun conteneur
 * transformé entre eux et le décor — pour que les lueurs en screen se
 * mélangent vraiment au fond. La vue (caméras) préfixe chaque nœud.
 *   x, y     coin haut-gauche dans le monde (1080 × 1920)
 *   w, h     taille, si elle change
 *   s/sx/sy, rot   échelle et rotation autour du pivot (ox, oy) ∈ [0, 1]
 */
export function place(el, view, { x = 0, y = 0, w, h, s = 1, sx = s, sy = s, rot = 0, ox = 0.5, oy = 0.5 } = {}) {
  if (w !== undefined) {
    el.style.width = `${w}px`;
    el._w = w;
  }
  if (h !== undefined) {
    el.style.height = `${h}px`;
    el._h = h;
  }
  let t = `${view} translate(${x}px, ${y}px)`;
  if (sx !== 1 || sy !== 1 || rot !== 0) {
    const px = (el._w ?? 0) * ox;
    const py = (el._h ?? 0) * oy;
    t += ` translate(${px}px, ${py}px) rotate(${rot}deg) scale(${sx}, ${sy}) translate(${-px}px, ${-py}px)`;
  }
  el.style.transform = t;
}

export const show = (el, visible) => {
  el.style.visibility = visible ? '' : 'hidden';
};

/* ─── Texte : jamais de fondu, un masque qui monte, mot par mot ─── */

/**
 * Découpe un texte en mots masquables. '\n' coupe la ligne ; une espace
 * insécable ( ) garde deux mots ensemble. `accent` : mots à colorer.
 */
export function words(parent, text, { accent = [] } = {}) {
  const list = [];
  text.split('\n').forEach((line, li) => {
    if (li) parent.appendChild(document.createElement('br'));
    line.split(' ').forEach((word, wi) => {
      if (wi) parent.appendChild(document.createTextNode(' '));
      const outer = document.createElement('span');
      outer.className = accent.includes(word) ? 'w accent' : 'w';
      const inner = document.createElement('span');
      inner.className = 'wi';
      inner.textContent = word;
      outer.appendChild(inner);
      parent.appendChild(outer);
      list.push({ outer, inner, line: li, enter: 0, exit: 0 });
    });
  });
  return list;
}

/**
 * Révélation : le bord haut du clip-path se rétracte (le masque monte) pendant
 * que le mot remonte dans sa fenêtre. easeOutExpo, `step` images entre deux mots.
 * `start` peut aussi être la liste des images de départ, mot par mot.
 */
export function reveal(f, list, start, { step = 4, dur = 20 } = {}) {
  list.forEach((w, i) => {
    const s = Array.isArray(start) ? start[i] : start + i * step;
    w.enter = anim(f, [s, s + dur], [0, 1], easeOutExpo);
  });
  paintMask(list);
}

/** Les images de départ d'un texte révélé mot par mot (pour le registre des arrivées). */
export const wordStarts = (text, start, step = 4) => text.split(/[ \n]/).map((_, i) => start + i * step);

/** Sortie, plus rapide que l'entrée : le masque continue de monter et avale le mot (easeInExpo). */
export function conceal(f, list, start, { step = 3, dur = 12, byLine = false } = {}) {
  list.forEach((w, i) => {
    const s = start + (byLine ? w.line : i) * step;
    w.exit = anim(f, [s, s + dur], [0, 1], easeInExpo);
  });
  paintMask(list);
}

function paintMask(list, rise = 0.62) {
  for (const w of list) {
    const visible = w.enter > 0.0005 && w.exit < 0.9995;
    w.outer.style.visibility = visible ? '' : 'hidden';
    if (!visible) continue;
    const top = (1 - Math.min(1, w.enter)) * 100;
    const bottom = w.exit * 100;
    w.outer.style.clipPath = `inset(${top.toFixed(3)}% 0 ${bottom.toFixed(3)}% 0)`;
    const y = (1 - w.enter) * rise - w.exit * rise;
    w.inner.style.transform = `translateY(${y.toFixed(4)}em)`;
  }
}

/* ─── Tracés : stroke-dasharray, le chemin porte pathLength="1" ─── */

export function draw(path, p) {
  path.style.visibility = p <= 0.0005 ? 'hidden' : '';
  path.style.strokeDasharray = '1 2';
  path.style.strokeDashoffset = String(1 - Math.min(1, p));
}
