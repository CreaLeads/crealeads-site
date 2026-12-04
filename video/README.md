# Vidéo CreaLeads.ai — 1080 × 1920, 30 fps, 40 s

Rendu image par image en HTML/CSS/JS, capturé par Playwright, assemblé par ffmpeg.
Aucune bibliothèque d'animation : tout part de `src/motion.js`. Le brief complet est dans `BRIEF.md`.

## Installation

```bash
npm install
node node_modules/ffmpeg-static/install.js
node node_modules/playwright/cli.js install chromium
```

npm 12 ne lance plus les scripts d'installation (d'où la deuxième ligne), et `npx playwright` ne marche
pas ici : le `:` de `Site:App` casse le PATH.

## Travailler

| Commande | Rôle |
| --- | --- |
| `node tools/serve.mjs` | aperçu sur http://127.0.0.1:4173/ — `?from=480&to=760` borne la lecture, espace : lecture, flèches : image par image |
| `node tools/still.mjs --blur 612 640` | images fixes dans `out/stills/`, nettes et floutées comme le rendu (`--samples 16` pour plus d'échantillons) |
| `node tools/check.mjs` | vérifie qu'aucune image ne voit arriver deux éléments (`--list` pour la partition complète) |
| `node tools/render.mjs --scale 1 --samples 1 --name brouillon` | brouillon du film en ~1 min, sans flou |
| `node tools/render.mjs --from 480 --to 760 --name scene4` | rendu final d'une plage dans `out/scene4/final.mp4` |
| `node tools/render.mjs` | le film complet dans `out/film/final.mp4` |
| `node tools/verify.mjs out/film/final.mp4 --frames 128,634` | images identiques consécutives, écarts, extraction d'images |

`?f=N` affiche directement la sous-image N (0 → 4799, temps = N / 4).

## Structure

- `src/motion.js` — les primitives : courbes, `anim`, `stagger`, `camera`, `glow`, `grain`
- `src/kit.js` — nœuds posés dans le monde, texte révélé par masque, tracés
- `src/stage.js` — les trois profondeurs, et les raccords (cercle, balayage) par masques complémentaires
- `src/scenes/` — une scène par fichier : `START`, `END`, `build`, `update`, ses passages rapides (`BLUR`)
  - `s1-accroche` · `s2-planning` · `s3-casse` · `s4-chaine` · `s5-produit` · `s6-zone` · `s7-signature`
  - `zoom34` — le zoom traversant 3 → 4 (la tuile de la scène 3 devient la tuile DEMANDE)
- `tools/` — serveur, captures, rendu, vérifications

## Rendu

1. Chaque échantillon est capturé en 2160 × 3840 (Chromium, facteur 2).
2. L'image finale k est la moyenne de ses échantillons, tous pris dans la fenêtre [k − 0,75 ; k] — les
   4 sous-images à 120 fps du brief. C'est le calcul de `tmix=frames=4`, fait en mémoire.
3. Sur les passages très rapides (déclarés par chaque scène dans `BLUR`), 8 ou 16 échantillons dans la
   même fenêtre : même longueur de flou, mais une traînée continue au lieu de 4 copies nettes.
4. Réduction lanczos en 1080 × 1920, x264 CRF 18, yuv420p, BT.709.
