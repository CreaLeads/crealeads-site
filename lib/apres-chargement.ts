// Lance `cb` une fois la page chargée et le navigateur au repos, ou plus tôt
// si le visiteur interagit (défilement, toucher, clavier). Sert à sortir le
// JavaScript non essentiel (animations, vidéo, pixel) du chemin critique.
export function apresChargement(cb: () => void, { surInteraction = true, delaiMax = 3000, attente = 0 } = {}) {
  let fait = false;
  const lancer = () => {
    if (fait) return;
    fait = true;
    nettoyer();
    cb();
  };
  const evts = ["scroll", "pointerdown", "keydown", "touchstart"] as const;
  // `attente` : pause après le chargement, pour laisser le premier affichage se terminer
  const auRepos = () =>
    window.setTimeout(() => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(lancer, { timeout: delaiMax });
      else window.setTimeout(lancer, 200);
    }, attente);
  const surLoad = () => auRepos();
  if (surInteraction) evts.forEach((e) => window.addEventListener(e, lancer, { passive: true, once: true }));
  if (document.readyState === "complete") auRepos();
  else window.addEventListener("load", surLoad, { once: true });

  function nettoyer() {
    evts.forEach((e) => window.removeEventListener(e, lancer));
    window.removeEventListener("load", surLoad);
  }
  return () => {
    fait = true;
    nettoyer();
  };
}
