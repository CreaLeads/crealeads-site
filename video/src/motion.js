/**
 * motion.js — les primitives de mouvement de la vidéo CreaLeads.ai
 *
 * Aucune bibliothèque. Tout est une fonction pure du temps, compté en images
 * finales (30 fps). Le rendu échantillonne 4 sous-images par image (120 fps) :
 * la sous-image N correspond au temps f = N / 4. Rien ne dépend de l'horloge.
 */

export const FPS = 30;
export const SUBFRAMES = 4;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION = 1200; // images finales (40 s)

const TAU = Math.PI * 2;
const clamp01 = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t);
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;

/* ════════════════════════════════════════════════════════════════════════
   1. COURBES D'ACCÉLÉRATION — f(t) → t', t ∈ [0, 1]
   ════════════════════════════════════════════════════════════════════════ */

const E10 = 2 ** -10;

/** Toutes les ENTRÉES. 1 − 2^(−10t), renormalisée pour finir pile à 1 (sinon saut de 0,1 % à l'arrivée). */
export const easeOutExpo = (t) => (1 - 2 ** (-10 * clamp01(t))) / (1 - E10);

/** Toutes les SORTIES. 2^(10(t−1)), renormalisée pour partir pile de 0. */
export const easeInExpo = (t) => (2 ** (10 * (clamp01(t) - 1)) - E10) / (1 - E10);

/** Les mouvements de CAMÉRA. */
export const easeInOutQuint = (t) => {
  t = clamp01(t);
  return t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2;
};

/**
 * Les dérives longues (caméra globale sur 40 s, impulsion qui traverse la chaîne).
 * Une quintique y serait quasi immobile pendant les 8 premières et 8 dernières
 * secondes ; le sinus garde une vitesse non nulle presque tout le temps.
 */
export const easeInOutSine = (t) => (1 - Math.cos(Math.PI * clamp01(t))) / 2;

/**
 * L'INTERFACE et les cartes : dépasse sa cible, puis revient.
 * Dépassement maximal = 4s³ / 27(s+1)² de l'amplitude : s = 1.7 → 10 %.
 * Une carte qui grandit de 0.7 à 1 culmine donc à 1.03 : les 2 à 4 % voulus.
 */
export function backOut(s = 1.7) {
  const c = s + 1;
  const curve = (t) => {
    const u = clamp01(t) - 1;
    return 1 + c * u * u * u + s * u * u;
  };
  curve.overshoot = (4 * s ** 3) / (27 * c * c);
  return curve;
}

/** Le paramètre s qui donne un dépassement de `p` (fraction de l'amplitude). */
export function backOutFor(p) {
  let lo = 0;
  let hi = 10;
  for (let i = 0; i < 60; i++) {
    const s = (lo + hi) / 2;
    if (backOut(s).overshoot < p) lo = s;
    else hi = s;
  }
  return backOut((lo + hi) / 2);
}

/**
 * Ce qui doit VIBRER. Oscillateur amorti m·x″ + c·x′ + k·x = k·1 (réponse à un échelon).
 * t ∈ [0, 1] couvre le temps de stabilisation (enveloppe < 0,1 %).
 *   curve.frames      durée naturelle en images : anim(f, [f0, f0 + curve.frames], …)
 *   curve.impulse(t)  réponse à un choc : part de 0, crête à 1, s'éteint en oscillant
 */
export function spring(mass = 1, stiffness = 180, damping = 12) {
  const w0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  let step;
  let impulse;
  let settle;

  if (zeta < 1) {
    const wd = w0 * Math.sqrt(1 - zeta * zeta);
    const a = zeta * w0;
    step = (tau) => 1 - Math.exp(-a * tau) * (Math.cos(wd * tau) + (a / wd) * Math.sin(wd * tau));
    impulse = (tau) => Math.exp(-a * tau) * Math.sin(wd * tau);
    settle = Math.log(1000) / a;
  } else if (zeta === 1) {
    step = (tau) => 1 - Math.exp(-w0 * tau) * (1 + w0 * tau);
    impulse = (tau) => tau * Math.exp(-w0 * tau);
    settle = 9.23 / w0;
  } else {
    const r1 = -w0 * (zeta - Math.sqrt(zeta * zeta - 1));
    const r2 = -w0 * (zeta + Math.sqrt(zeta * zeta - 1));
    step = (tau) => 1 + (r2 * Math.exp(r1 * tau) - r1 * Math.exp(r2 * tau)) / (r1 - r2);
    impulse = (tau) => Math.exp(r1 * tau) - Math.exp(r2 * tau);
    settle = Math.log(1000) / -r1;
  }

  // crête de la réponse impulsionnelle, pour la normaliser à 1
  let peak = 0;
  for (let i = 1; i <= 400; i++) peak = Math.max(peak, Math.abs(impulse((settle * i) / 400)));

  const curve = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : step(t * settle));
  curve.impulse = (t) => (t <= 0 || t >= 1 ? 0 : impulse(t * settle) / peak);
  curve.frames = Math.ceil(settle * FPS);
  curve.zeta = zeta;
  return curve;
}

/* ════════════════════════════════════════════════════════════════════════
   2. INTERPOLATION
   ════════════════════════════════════════════════════════════════════════ */

/**
 * anim(f, [f0, f1], [v0, v1], courbe) — v0 avant f0, v1 après f1, la courbe entre les deux.
 * La courbe est obligatoire : aucune propriété ne bouge sans courbe.
 */
export function anim(f, [f0, f1], [v0, v1], curve) {
  if (typeof curve !== 'function') throw new Error("anim() : courbe obligatoire — rien n'est linéaire");
  const t = f1 === f0 ? (f >= f1 ? 1 : 0) : (f - f0) / (f1 - f0);
  return v0 + (v1 - v0) * curve(clamp01(t));
}

/** animMany(f, [f0, f1], { prop: [v0, v1], … }, courbe) — plusieurs propriétés d'un coup. */
export function animMany(f, range, props, curve) {
  const out = {};
  for (const key in props) out[key] = anim(f, range, props[key], curve);
  return out;
}

/** Une propriété qui enchaîne plusieurs mouvements : seq(f, v0, [f0, f1, v1, courbe], …). */
export function seq(f, v0, ...steps) {
  let v = v0;
  for (const [a, b, to, curve] of steps) {
    if (f <= a) break;
    v = anim(f, [a, b], [v, to], curve);
  }
  return v;
}

/** Des mouvements qui se chevauchent et s'additionnent : moves(f, base, [f0, f1, delta, courbe], …). */
export function moves(f, base, ...list) {
  let v = base;
  for (const [a, b, delta, curve] of list) v += anim(f, [a, b], [0, delta], curve);
  return v;
}

/** Un éclat : monte en `attack` images (easeOutExpo), redescend en `decay` images (easeInOutQuint). */
export function flash(f, f0, attack = 3, decay = 20) {
  if (f <= f0) return 0;
  if (f < f0 + attack) return easeOutExpo((f - f0) / attack);
  return 1 - easeInOutQuint((f - f0 - attack) / decay);
}

/** Mélange de deux couleurs hexadécimales. */
export function mixColor(a, b, t) {
  const pa = hex(a);
  const pb = hex(b);
  const c = pa.map((v, i) => Math.round(lerp(v, pb[i], clamp01(t))));
  return `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
}
export const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const rgba = (h, a) => `rgba(${hex(h).join(', ')}, ${a})`;

/* ════════════════════════════════════════════════════════════════════════
   3. DÉCALAGES
   ════════════════════════════════════════════════════════════════════════ */

/**
 * stagger(i, décalage) — image de départ du i-ème élément d'une série.
 * Règle : 3 à 5 images entre deux éléments d'une même série.
 */
export function stagger(i, offset = 4) {
  if (offset < 3 || offset > 5) throw new Error(`stagger : ${offset} images, la règle impose 3 à 5`);
  return i * offset;
}

/**
 * Les masses (35 cases, des dizaines d'épingles) ne tiennent pas à 3 images
 * d'écart. Leurs éléments se décalent d'un nombre entier de sous-images
 * (¼ d'image à 120 fps) : la vague reste continue et jamais deux éléments ne
 * partent au même instant de rendu.
 */
export function staggerMass(i, subimages = 1) {
  if (!Number.isInteger(subimages) || subimages < 1) throw new Error('staggerMass : un nombre entier de sous-images, au moins 1');
  return (i * subimages) / SUBFRAMES;
}

/**
 * Registre des arrivées : chaque élément qui entre déclare son image de départ.
 * Deux éléments isolés n'arrivent jamais sur la même image ; les éléments d'une
 * même masse (même `group`) jamais sur la même sous-image.
 */
const arrivals = [];
export function cue(name, frame, group = null) {
  arrivals.push({ name, frame, group });
  return frame;
}
export function checkCues() {
  const sorted = [...arrivals].sort((a, b) => a.frame - b.frame);
  const collisions = [];
  for (let i = 0; i < sorted.length; i++) {
    for (let j = i + 1; j < sorted.length && sorted[j].frame - sorted[i].frame < 1; j++) {
      const a = sorted[i];
      const b = sorted[j];
      const sameMass = a.group && a.group === b.group;
      const clash = sameMass
        ? Math.round(a.frame * SUBFRAMES) === Math.round(b.frame * SUBFRAMES)
        : Math.round(a.frame) === Math.round(b.frame);
      if (clash) collisions.push([Math.round(a.frame), [a.name, b.name]]);
    }
  }
  return { count: arrivals.length, collisions, arrivals: sorted.map((a) => ({ ...a, frame: +a.frame.toFixed(2) })) };
}

/* ════════════════════════════════════════════════════════════════════════
   4. CAMÉRA — la scène entière dérive en permanence
   ════════════════════════════════════════════════════════════════════════ */

/**
 * camera(f) — translation lente + zoom 1.00 → 1.06 sur les 40 s, plus un
 * flottement. Le flottement principal est une orbite (x en cosinus, y en
 * sinus, même période) : sa vitesse est constante, elle ne passe jamais par
 * zéro. Les petites ondulations par-dessus restent plus lentes que l'orbite,
 * elles ne peuvent pas l'annuler : aucune image n'est identique à la précédente.
 */
export function camera(f) {
  const p = easeInOutSine(f / DURATION);
  const orbit = (TAU * f) / 240;
  return {
    x: lerp(0, -16, p) + 4.5 * Math.cos(orbit) + 0.5 * Math.sin((TAU * f) / 73 + 2.1),
    y: lerp(0, -28, p) + 4.5 * Math.sin(orbit) + 0.4 * Math.sin((TAU * f) / 97 + 0.2),
    scale: lerp(1.0, 1.06, p) + 0.0012 * Math.sin((TAU * f) / 157 + 1.9),
    rotate: 0.1 * Math.sin((TAU * f) / 311 + 0.4), // degrés
  };
}

/**
 * La caméra en transform CSS, pour une profondeur donnée :
 * 0 = infini (immobile), 1 = plan médian, > 1 = avant-plan (bouge plus).
 */
export function cameraCSS(cam, depth = 1) {
  const cx = WIDTH / 2;
  const cy = HEIGHT / 2;
  const s = 1 + (cam.scale - 1) * depth;
  return (
    `translate(${cam.x * depth}px, ${cam.y * depth}px) ` +
    `translate(${cx}px, ${cy}px) rotate(${cam.rotate * depth}deg) scale(${s}) translate(${-cx}px, ${-cy}px)`
  );
}

/* ════════════════════════════════════════════════════════════════════════
   5. LUEUR — trois couches floues, pas un box-shadow
   ════════════════════════════════════════════════════════════════════════ */

export const GLOW_LAYERS = [
  { blur: 20, alpha: 0.62 },
  { blur: 60, alpha: 0.34 },
  { blur: 140, alpha: 0.2 },
];

/**
 * glow(couleur, intensité) — trois copies floues (20 / 60 / 140 px), opacités
 * décroissantes, mélangées en screen : la lumière s'additionne au décor au
 * lieu de le recouvrir. Renvoie l'élément ; el.set(intensité) à chaque image.
 *   shape : 'rect' (radius en px), 'circle', ou un nœud SVG cloné dans chaque couche
 *   el.each(fn) applique fn(copie) à chaque couche (ex. stroke-dashoffset d'un tracé)
 */
export function glow(color, intensity = 1, { shape = 'rect', radius = 0 } = {}) {
  const el = document.createElement('div');
  el.className = 'glow';
  el.style.cssText = 'position:absolute;left:0;top:0;transform-origin:0 0;mix-blend-mode:screen;pointer-events:none;';
  const copies = [];
  const layers = GLOW_LAYERS.map(({ blur }) => {
    const layer = document.createElement('div');
    layer.style.cssText = `position:absolute;inset:0;filter:blur(${blur}px);mix-blend-mode:screen;`;
    if (shape === 'rect' || shape === 'circle') {
      layer.style.background = color;
      layer.style.borderRadius = shape === 'circle' ? '50%' : `${radius}px`;
    } else {
      const copy = shape.cloneNode(true);
      copy.style.color = color;
      layer.appendChild(copy);
      copies.push(copy);
    }
    el.appendChild(layer);
    return layer;
  });
  el.set = (i) => {
    el.style.display = i <= 0.002 ? 'none' : '';
    layers.forEach((layer, k) => (layer.style.opacity = Math.min(1, GLOW_LAYERS[k].alpha * i).toFixed(4)));
    return el;
  };
  el.each = (fn) => copies.forEach(fn);
  return el.set(intensity);
}

/* ════════════════════════════════════════════════════════════════════════
   6. GRAIN — un bruit qui change à chaque image
   ════════════════════════════════════════════════════════════════════════ */

let grainTurbulence = null;

/**
 * grain(f) — texture feTurbulence dont la graine suit l'image, opacité 0.035.
 * Les 4 sous-images d'une même image finale partagent la graine (⌈N/4⌉) :
 * le flou de mouvement moyenne ces 4 sous-images, il ne doit pas lisser le grain.
 */
export function grain(f, parent = document.body) {
  if (!grainTurbulence) {
    parent.insertAdjacentHTML(
      'beforeend',
      `<svg class="grain" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}"
          style="position:absolute;left:0;top:0;opacity:0.035;pointer-events:none">
        <filter id="grain-noise" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" seed="0" stitchTiles="stitch"/>
          <feColorMatrix type="matrix" values="0.8 0.8 0.8 0 -0.7  0.8 0.8 0.8 0 -0.7  0.8 0.8 0.8 0 -0.7  0 0 0 0 1"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-noise)"/>
      </svg>`,
    );
    grainTurbulence = parent.querySelector('.grain feTurbulence');
  }
  const seed = Math.ceil(f - 1e-6);
  grainTurbulence.setAttribute('seed', String(seed));
  return seed;
}
