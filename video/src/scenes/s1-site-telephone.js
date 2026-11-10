/**
 * Scène 1 — images 0 → 150 : l'accroche, sur le vrai site.
 *
 * Un téléphone arrive du fond, écran allumé sur crealeads.fr. Le titre du
 * site se révèle mot par mot (« Des chantiers signés, pas des contacts. »),
 * la caméra plonge sur le logo CreaLeads, puis revient au titre qui se
 * réécrit : « Le bouche-à-oreille a une limite. » — et « limite » se fait
 * barrer. Le masque circulaire s'ouvre depuis le trait sur la scène 2.
 */
import { anim, moves, flash, cue, glow, backOutFor, easeOutExpo, easeInExpo, easeInOutQuint, easeInOutSine, mixColor, lerp } from '../motion.js';
import { C, node, svg, place, show, words, reveal, conceal, draw, wordStarts } from '../kit.js';

export const START = 0;
export const END = 150;
export const POST = 0;

/* ─── Le téléphone et la page (390 px de large, comme un vrai mobile) ─── */
const PHONE = { w: 470, h: 980, pad: 12 };
const SITE_W = 390;
const S = (PHONE.w - 2 * PHONE.pad) / SITE_W; // échelle page → monde
const SCREEN = { x: 540 - PHONE.w / 2 + PHONE.pad, y: 960 - PHONE.h / 2 + PHONE.pad };
const world = (sx, sy) => ({ x: SCREEN.x + sx * S, y: SCREEN.y + sy * S });
const H1_Y = 196; // haut du titre dans la page
const LOGO = world(34 + 56, 40);
const H1 = world(195, H1_Y + 42);

/* ─── Partition ─── */
const PHONE_IN = 0; // le téléphone est là dès la première image, au loin
const TITLE = 8;
const LOGO_BEAT = 58;
const OUT = 70; // l'ancien titre s'en va, ligne par ligne
const REWRITE = 84;
const STRIKE = 108; // « limite » barré en 12 images
const STRIKE_DUR = 12;
export const WIPE = { start: 128, end: 156 };
// passages rapides : l'arrivée du téléphone, les plongées de caméra, le cercle
export const BLUR = [[0, 30, 16], [30, 96, 8], [126, 156, 16]];

const T1 = 'Des chantiers signés,\npas des contacts.';
const T2 = 'Le bouche-à-oreille\na une limite.';
const LAND = backOutFor(0.035);

{
  cue('s1 téléphone', PHONE_IN);
  wordStarts(T1, TITLE).forEach((f, k) => cue(`s1 ${T1.split(/[ \n]/)[k]}`, f));
  wordStarts(T2, REWRITE).forEach((f, k) => cue(`s1 ${T2.split(/[ \n]/)[k]}`, f));
  cue('s1 trait sur « limite »', STRIKE);
}

let bg;
let shine;
let shadow;
let screenGlow;
let phone;
let logoHalo;
let oldTitle;
let newTitle;
let strike;
let strikeGeo = { x: 0, y: 0, w: 0 };

const SITE = `
  <div class="site-nav"><span class="site-logo">Crea<b>Leads</b></span><span class="site-login">Se connecter</span></div>
  <div class="site-pill"><i></i>Pour les artisans du bâtiment</div>
  <div class="site-h1 old"></div>
  <div class="site-h1 new"></div>
  <p class="site-lead">CreaLeads trouve des clients aux artisans du bâtiment, de la pub jusqu'au chantier signé. Pendant que vous êtes sur le chantier.</p>
  <ul class="site-checks"><li>Pub Facebook &amp; Instagram sur votre zone</li><li>Demandes de devis qualifiées 24h/24</li><li>Un seul artisan par métier et par zone</li></ul>
  <div class="site-cta">Réserver un appel de 20 min</div>
  <div class="site-cta2">Vérifier si mon secteur est libre</div>
  <div class="site-note">Gratuit et sans engagement.</div>`;

export function build(root) {
  bg = node(root, 's1-bg');
  shine = node(root, 's1-shine');
  shadow = node(root, 's1-phone-shadow');
  screenGlow = glow(C.greenLight, 0, { radius: 56 });
  root.appendChild(screenGlow);
  phone = node(root, 's1-phone', `<div class="s1-screen"><div class="site">${SITE}</div></div><i class="btn a"></i><i class="btn b"></i><i class="btn c"></i>`);
  const site = phone.querySelector('.site');
  site.style.transform = `scale(${S})`;
  logoHalo = document.createElement('div');
  logoHalo.className = 'site-halo';
  site.prepend(logoHalo);
  oldTitle = site.querySelector('.site-h1.old');
  oldTitle.words = words(oldTitle, T1);
  newTitle = site.querySelector('.site-h1.new');
  newTitle.words = words(newTitle, T2);
  // les deuxièmes lignes sont en vert, comme sur le site
  for (const t of [oldTitle, newTitle]) t.words.filter((w) => w.line === 1).forEach((w) => w.outer.classList.add('green'));
  strike = document.createElement('div');
  strike.className = 'site-strike';
  strike.innerHTML = '<svg viewBox="0 0 100 10"><path d="M5 5H95" pathLength="1"/></svg>';
  site.appendChild(strike);
}

/** Une fois les polices chargées : la place exacte de « limite » dans la page. */
export function layout() {
  const word = newTitle.words.find((w) => w.inner.textContent.startsWith('limite')).inner;
  const probe = document.createElement('span');
  probe.textContent = 'limite';
  probe.style.cssText = 'position:absolute;visibility:hidden';
  word.appendChild(probe);
  const size = parseFloat(getComputedStyle(newTitle).fontSize);
  // le mot se mesure dans le titre (positionné), le titre dans la page
  strikeGeo = { x: newTitle.offsetLeft + word.offsetLeft - 0.05 * size, y: newTitle.offsetTop + word.offsetTop + 0.6 * size, w: probe.offsetWidth + 0.1 * size, h: 0.15 * size };
  probe.remove();
  const svgEl = strike.firstChild;
  svgEl.setAttribute('viewBox', `0 0 ${strikeGeo.w} ${strikeGeo.h}`);
  svgEl.firstChild.setAttribute('d', `M${strikeGeo.h / 2} ${strikeGeo.h / 2}H${strikeGeo.w - strikeGeo.h / 2}`);
  svgEl.firstChild.style.strokeWidth = `${0.62 * strikeGeo.h}px`;
  Object.assign(strike.style, { left: `${strikeGeo.x}px`, top: `${strikeGeo.y - strikeGeo.h / 2}px`, width: `${strikeGeo.w}px`, height: `${strikeGeo.h}px` });
}

/** La caméra : plan large sur le téléphone, plongée sur le logo, retour sur le titre. */
function cam(f) {
  const Q = easeInOutQuint;
  const fx = moves(f, 540, [30, 58, LOGO.x - 540, Q], [66, 94, H1.x - LOGO.x, Q]);
  const fy = moves(f, 960, [30, 58, LOGO.y - 960, Q], [66, 94, H1.y - LOGO.y, Q]);
  const k = moves(f, 0.92, [30, 58, 5.4 - 0.92, Q], [58, 72, 0.25, easeInOutSine], [66, 94, 2.25 - 5.65, Q], [100, 156, 0.08, easeInOutSine]);
  return { fx, fy, k };
}

/** Le centre du trait sur « limite », dans le monde : le cercle s'ouvre de là. */
export function wipeAt(f) {
  const c = cam(f);
  const p = world(strikeGeo.x + strikeGeo.w / 2, strikeGeo.y);
  return { x: 540 + (p.x - c.fx) * c.k, y: 960 + (p.y - c.fy) * c.k };
}

export function update(f, stage) {
  const view = stage.view(1, cam(f));

  /* le monde sombre autour, opaque : le cercle révélera la scène 2 */
  place(bg, '', { x: -60, y: -60, w: 1200, h: 2040 });

  /* le téléphone arrive du fond : il grandit, se redresse, se pose (backOut) */
  const p = anim(f, [PHONE_IN, PHONE_IN + 26], [0, 1], LAND);
  const tilt = 1 - anim(f, [PHONE_IN, PHONE_IN + 24], [0, 1], easeOutExpo);
  const s = lerp(0.3, 1, p);
  const y = lerp(560, 0, p);
  const ph = { x: 540 - PHONE.w / 2, y: 960 - PHONE.h / 2 + y, w: PHONE.w, h: PHONE.h };
  place(phone, view, { ...ph, s });
  if (tilt > 0.001) {
    // la perspective seulement pendant l'arrivée : ensuite, rendu 2D net
    const cx = PHONE.w / 2;
    const cy = PHONE.h / 2;
    phone.style.transform += ` translate(${cx}px, ${cy}px) perspective(1600px) rotateX(${30 * tilt}deg) rotateZ(${-7 * tilt}deg) translate(${-cx}px, ${-cy}px)`;
  }
  // l'écran éclaire le décor, 3 images après le téléphone ; l'ombre suit avec une autre courbe
  const g = anim(f - 3, [PHONE_IN, PHONE_IN + 26], [0, 1], LAND);
  screenGlow.set(0.22 + 0.3 * g + 0.5 * flash(f, LOGO_BEAT, 4, 24));
  place(screenGlow, view, { x: SCREEN.x, y: SCREEN.y + y, w: PHONE.w - 2 * PHONE.pad, h: PHONE.h - 2 * PHONE.pad, s: lerp(0.3, 1, g) });
  const q = anim(f, [PHONE_IN + 2, PHONE_IN + 30], [0, 1], easeOutExpo);
  shadow.style.opacity = (0.85 * q).toFixed(4);
  place(shadow, view, { x: ph.x + 30, y: ph.y + lerp(220, 60, q), w: PHONE.w - 60, h: PHONE.h, s: lerp(0.4, 1, q) });
  shine.style.opacity = (0.7 * g).toFixed(4);
  place(shine, view, { x: 540 - 800, y: 960 - 900, w: 1600, h: 1800 });

  /* le titre du site, puis sa réécriture */
  reveal(f, oldTitle.words, TITLE, { step: 4, dur: 18 });
  conceal(f, oldTitle.words, OUT, { step: 3, dur: 12, byLine: true });
  reveal(f, newTitle.words, REWRITE, { step: 4, dur: 20 });

  /* le logo : une lueur verte le soulève quand la caméra s'y pose */
  logoHalo.style.opacity = (0.15 + 0.85 * flash(f, LOGO_BEAT, 6, 30)).toFixed(4);

  /* « limite » barré, puis le mot recule */
  const limite = newTitle.words.find((w) => w.inner.textContent.startsWith('limite')).inner;
  limite.style.color = mixColor('#17936b', '#8b9891', anim(f, [STRIKE + 6, STRIKE + 26], [0, 1], easeOutExpo));
  show(strike, f > STRIKE);
  draw(strike.querySelector('path'), anim(f, [STRIKE, STRIKE + STRIKE_DUR], [0, 1], easeOutExpo));
}
