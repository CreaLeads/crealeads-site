/**
 * Point d'entrée. Deux modes :
 *   ?render          rendu : la page ne fait rien d'elle-même, Playwright appelle window.__frame(N)
 *   (par défaut)     aperçu : lecteur avec curseur ; ?from=480&to=760 borne la lecture
 * ?f=N affiche directement la sous-image N (0 → 4799, temps = N / 4).
 */
import { createStage, circleWipe, sweepWipe, withCamera } from './stage.js';
import { checkCues, anim, easeInOutSine, SUBFRAMES, DURATION, FPS, WIDTH, HEIGHT } from './motion.js';
import * as s1 from './scenes/s1-accroche.js';
import * as s2 from './scenes/s2-planning.js';
import * as s3 from './scenes/s3-casse.js';
import * as s4 from './scenes/s4-chaine.js';
import * as s5 from './scenes/s5-produit.js';
import * as s6 from './scenes/s6-zone.js';
import * as s7 from './scenes/s7-signature.js';

// ordre de peinture : une scène qui en recouvre une autre pendant un raccord passe après elle
// (la 3 passe devant la 4 : c'est elle qui traverse la caméra ; les onglets de la 4 devant la fenêtre de la 5)
const SCENES = [s1, s2, s5, s4, s3, s6, s7];
const TRANSITIONS = [
  circleWipe({ from: [s1], to: [s2], ...s1.WIPE, origin: (f) => withCamera(f, s1.glowAt(f)) }),
  sweepWipe({ from: [s2], to: [s3], ...s2.WIPE, dir: 'down' }),
  circleWipe({ from: [s4, s5], to: [s6], ...s5.WIPE, origin: (f) => withCamera(f, s5.pinAt(f)) }),
  sweepWipe({ from: [s6], to: [s7], ...s7.WIPE, dir: 'up' }),
];

const params = new URLSearchParams(location.search);
const stage = createStage(document.getElementById('stage'), SCENES, TRANSITIONS);
// la scène 1 s'ouvre dans le noir : les poussières apparaissent avec la lueur
stage.fgLevel = (f) => anim(f, [20, 120], [0, 1], easeInOutSine);

await Promise.all([document.fonts.load('400 20px Inter'), document.fonts.load('800 20px Inter'), document.fonts.load('800 20px Outfit')]);
await document.fonts.ready;
stage.layout();

window.__frame = (N) => stage.render(N);
window.__cues = () => checkCues();
// échantillons de flou pour l'image finale k : 4 (les sous-images du brief), plus sur les passages rapides
window.__samples = (k) => Math.max(4, ...SCENES.flatMap((s) => (s.BLUR ?? []).filter(([a, b]) => k >= a && k < b).map(([, , n]) => n)));

if (params.has('f')) stage.render(Number(params.get('f')));
if (!params.has('render')) player();
window.__ready = true;

function player() {
  const frame = document.getElementById('frame');
  const dev = document.getElementById('dev');
  const scrub = document.getElementById('scrub');
  const time = document.getElementById('time');
  const play = document.getElementById('play');
  const from = Number(params.get('from') ?? 0);
  const to = Number(params.get('to') ?? DURATION);
  dev.hidden = false;
  scrub.min = from;
  scrub.max = to - 0.25;

  const fit = () => {
    const k = Math.min(innerWidth / WIDTH, (innerHeight - 52) / HEIGHT);
    frame.style.transform = `translateX(${(innerWidth - WIDTH * k) / 2}px) scale(${k})`;
  };
  addEventListener('resize', fit);
  fit();

  let f = params.has('f') ? Number(params.get('f')) / SUBFRAMES : from;
  let playing = false;
  let last = 0;
  const show = () => {
    stage.render(Math.round(f * SUBFRAMES));
    scrub.value = f;
    time.textContent = `${f.toFixed(2)} · ${(f / FPS).toFixed(2)} s`;
  };
  const tick = (now) => {
    if (!playing) return;
    f += Math.min(4, ((now - last) / 1000) * FPS);
    last = now;
    if (f >= to) f = from;
    show();
    requestAnimationFrame(tick);
  };
  const toggle = () => {
    playing = !playing;
    play.textContent = playing ? '❚❚' : '▶︎';
    last = performance.now();
    if (playing) requestAnimationFrame(tick);
  };
  play.onclick = toggle;
  scrub.oninput = () => {
    f = Number(scrub.value);
    show();
  };
  addEventListener('keydown', (e) => {
    if (e.code === 'Space') toggle();
    if (e.code === 'ArrowRight') f = Math.min(to - 0.25, f + (e.shiftKey ? 10 : 1));
    if (e.code === 'ArrowLeft') f = Math.max(from, f - (e.shiftKey ? 10 : 1));
    if (e.code.startsWith('Arrow')) show();
  });
  show();
}
