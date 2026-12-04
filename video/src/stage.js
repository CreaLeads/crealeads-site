/**
 * stage.js — le plateau : trois profondeurs en permanence.
 *   arrière-plan  lueurs floues qui dérivent (caméra × 0.35)
 *   plan médian   les scènes (caméra × 1, plus la caméra propre à chaque scène)
 *   avant-plan    poussières (caméra × 1.35), vignette, grain
 * Et les transitions : jamais de coupe ni de fondu, des masques complémentaires.
 */
import { anim, camera, cameraCSS, grain, rgba, easeInOutQuint, glow, WIDTH, HEIGHT, SUBFRAMES } from './motion.js';
import { node, place, show, C } from './kit.js';

const TAU = Math.PI * 2;

/** Hasard déterministe (mulberry32) : les mêmes tirages à chaque rendu. */
export function random(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Caméra de scène : le point (fx, fy) du monde vient au centre de l'écran, à l'échelle k. */
export function sceneCamCSS({ fx = WIDTH / 2, fy = HEIGHT / 2, k = 1 } = {}) {
  return `translate(${WIDTH / 2}px, ${HEIGHT / 2}px) scale(${k}) translate(${-fx}px, ${-fy}px)`;
}

/** La dérive globale appliquée à un point (profondeur 1) : où il tombe vraiment à l'écran. */
export function withCamera(f, { x, y }) {
  const cam = camera(f);
  const rad = (cam.rotate * Math.PI) / 180;
  const dx = (x - WIDTH / 2) * cam.scale;
  const dy = (y - HEIGHT / 2) * cam.scale;
  return { x: cam.x + WIDTH / 2 + dx * Math.cos(rad) - dy * Math.sin(rad), y: cam.y + HEIGHT / 2 + dx * Math.sin(rad) + dy * Math.cos(rad) };
}

/** Applique la caméra de scène à un point du monde : où il tombe à l'écran (avant la dérive globale). */
export const toScreen = ({ fx = WIDTH / 2, fy = HEIGHT / 2, k = 1 }, x, y) => ({
  x: WIDTH / 2 + (x - fx) * k,
  y: HEIGHT / 2 + (y - fy) * k,
});

const BLOBS = [
  { color: C.green, alpha: 0.11, size: 1300, x: 280, y: 520, ax: 70, ay: 90, px: 400, py: 520, ph: 0 },
  { color: C.greenLight, alpha: 0.05, size: 1100, x: 860, y: 1260, ax: 60, ay: 80, px: 460, py: 380, ph: 2 },
  { color: C.green, alpha: 0.08, size: 1500, x: 520, y: 1720, ax: 90, ay: 70, px: 610, py: 430, ph: 4 },
];

/* ─── Transitions ───
   La scène qui part n'est visible qu'hors du masque, celle qui arrive qu'à
   l'intérieur : deux clip-path complémentaires, en coordonnées d'écran. */

/**
 * Masque circulaire qui s'étend depuis un point de l'écran. Son bord est un
 * anneau de lumière à traîne dégradée (assez large pour que les 4 sous-images
 * se fondent), et l'intérieur s'ouvre sur un éclat qui retombe.
 */
export function circleWipe({ from, to, start, end, origin }) {
  let ring;
  let light;
  return {
    from,
    to,
    start,
    end,
    build(layer) {
      light = node(layer, 'wipe-light');
      ring = node(layer, 'wipe-ring');
    },
    clips(f) {
      const { x, y } = origin(f);
      const far = Math.max(Math.hypot(x, y), Math.hypot(WIDTH - x, y), Math.hypot(x, HEIGHT - y), Math.hypot(WIDTH - x, HEIGHT - y));
      const r = Math.max(0.01, anim(f, [start, end], [0, far + 160], easeInOutQuint));
      const hole = `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
      const inside = `circle(${r}px at ${x}px ${y}px)`;
      const on = f > start && f < end;
      show(ring, on);
      show(light, on);
      place(ring, '', { x: x - r, y: y - r, w: 2 * r, h: 2 * r });
      // le clip-path de la lumière s'exprime dans son propre repère (centrée, 1800 × 1800)
      light.style.clipPath = `circle(${r}px at 900px 900px)`;
      light.style.opacity = (1 - anim(f, [start, end], [0, 1], easeInOutQuint)).toFixed(4);
      place(light, '', { x: x - 900, y: y - 900, w: 1800, h: 1800 });
      return { outside: `path(evenodd, "M0 0H${WIDTH}V${HEIGHT}H0Z${hole}")`, inside };
    },
  };
}

/** Balayage vertical : le bord avance vers le bas (`down`) ou vers le haut (`up`). */
export function sweepWipe({ from, to, start, end, dir }) {
  let edge;
  let edgeGlow;
  return {
    from,
    to,
    start,
    end,
    build(layer) {
      edgeGlow = glow(C.green, 0);
      layer.appendChild(edgeGlow);
      edge = node(layer, 'wipe-edge');
    },
    clips(f) {
      const p = anim(f, [start, end], [0, 1], easeInOutQuint);
      const y = dir === 'down' ? p * (HEIGHT + 40) - 20 : HEIGHT + 20 - p * (HEIGHT + 40);
      const on = f > start && f < end;
      show(edge, on);
      edgeGlow.set(on ? 1.3 : 0);
      for (const el of [edge, edgeGlow]) place(el, '', { x: -40, y: y - 2, w: WIDTH + 80, h: 4 });
      const above = `inset(0 0 ${HEIGHT - y}px 0)`;
      const below = `inset(${y}px 0 0 0)`;
      // vers le bas : la nouvelle scène descend du haut ; vers le haut : elle monte du bas
      return dir === 'down' ? { outside: below, inside: above } : { outside: above, inside: below };
    },
  };
}

export function createStage(root, scenes, transitions = []) {
  root.innerHTML = '';
  const bg = node(root, 'layer');
  const mid = node(root, 'layer');
  const wipes = node(root, 'layer');
  const fg = node(root, 'layer');

  /* arrière-plan */
  const blobs = BLOBS.map((b) => {
    const el = node(bg, 'blob');
    el.style.width = el.style.height = `${b.size}px`;
    el.style.background = `radial-gradient(closest-side, ${rgba(b.color, b.alpha)} 0%, ${rgba(b.color, b.alpha * 0.42)} 45%, ${rgba(b.color, 0)} 100%)`;
    return { ...b, el };
  });

  /* plan médian */
  const stage = { root, f: 0, cam: camera(0), bgLevel: () => 1, fgLevel: () => 1 };
  // les scènes sont des modules (non extensibles) : leurs conteneurs se retrouvent par cette table
  const containers = new Map();
  const mounted = scenes.map((scene) => {
    const container = node(mid, 'scene');
    containers.set(scene, container);
    scene.build(container, stage);
    return { scene, container };
  });
  stage.containerOf = (scene) => containers.get(scene);
  for (const t of transitions) t.build(wipes);

  /* avant-plan : poussières en suspension, quelques bokehs, vignette, grain */
  const rnd = random(7);
  const motes = Array.from({ length: 22 }, (_, i) => {
    const bokeh = i < 4;
    const size = bokeh ? 70 + rnd() * 70 : 2 + rnd() * 4.5;
    const el = node(fg, 'mote');
    el.style.width = el.style.height = `${size}px`;
    el.style.filter = `blur(${bokeh ? 18 : size * 0.45}px)`;
    el.style.background = bokeh ? rgba(C.greenLight, 0.05) : rgba(C.greenLight, 0.16 + rnd() * 0.22);
    return {
      el,
      size,
      x: rnd() * WIDTH,
      y: rnd() * (HEIGHT + 200),
      rise: bokeh ? 0.12 + rnd() * 0.12 : 0.22 + rnd() * 0.55,
      sway: 12 + rnd() * 26,
      period: 160 + rnd() * 260,
      phase: rnd() * TAU,
      depth: bokeh ? 1.6 : 1.2 + rnd() * 0.3,
    };
  });
  node(fg, 'vignette');

  stage.view = (depth = 1, sc) => `${cameraCSS(stage.cam, depth)} ${sceneCamCSS(sc)}`;

  /** Mesures qui dépendent des polices : appelé une fois les polices chargées. */
  stage.layout = () => mounted.forEach(({ scene }) => scene.layout?.(stage));

  /** Rend la sous-image N (120 fps) : le temps est f = N / 4 images finales. */
  stage.render = (N) => {
    const f = N / SUBFRAMES;
    stage.f = f;
    stage.cam = camera(f);

    const level = stage.bgLevel(f);
    const bgView = cameraCSS(stage.cam, 0.35);
    for (const b of blobs) {
      const x = b.x + b.ax * Math.sin((TAU * f) / b.px + b.ph);
      const y = b.y + b.ay * Math.sin((TAU * f) / b.py + b.ph * 1.7);
      b.el.style.opacity = level.toFixed(4);
      b.el.style.transform = `${bgView} translate(${x - b.size / 2}px, ${y - b.size / 2}px)`;
    }

    for (const { scene, container } of mounted) {
      const on = f >= scene.START - (scene.PRE ?? 0) && f < scene.END + (scene.POST ?? 0);
      container.style.display = on ? '' : 'none';
      container.style.clipPath = '';
      if (on) scene.update(f, stage);
    }
    for (const t of transitions) {
      const active = f >= t.start && f <= t.end;
      const { outside, inside } = t.clips(active ? f : t.start - 1);
      if (!active) continue;
      for (const s of t.from) containers.get(s).style.clipPath = outside;
      for (const s of t.to) containers.get(s).style.clipPath = inside;
    }

    const motesLevel = stage.fgLevel(f);
    for (const m of motes) {
      const span = HEIGHT + 200;
      const y = ((((m.y - m.rise * f) % span) + span) % span) - 100;
      const x = m.x + m.sway * Math.sin((TAU * f) / m.period + m.phase);
      m.el.style.opacity = motesLevel.toFixed(4);
      place(m.el, cameraCSS(stage.cam, m.depth), { x: x - m.size / 2, y: y - m.size / 2 });
    }

    grain(f, root);
  };

  return stage;
}

