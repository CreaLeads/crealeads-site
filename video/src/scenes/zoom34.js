/**
 * Le zoom traversant 3 → 4. La caméra plonge vers la tuile de la ligne 1
 * (« 34 demandes jamais rappelées ») : tout le reste de la scène 3 la dépasse
 * en accélérant, la tuile, elle, grandit calmement jusqu'au centre — et c'est
 * elle qui devient la tuile DEMANDE de la scène 4, grise puis verte.
 */
import { easeInOutQuint, lerp } from '../motion.js';

export const DIVE = { start: 444, handoff: 480, end: 492 };

/** Échelle à l'écran de la tuile partagée : 1 avant la plongée, 1.5 une fois posée dans la scène 4. */
export const tileScale = (f) => lerp(1, 1.5, easeInOutQuint((f - DIVE.start) / (DIVE.end - DIVE.start)));

/** Le point visé par la caméra glisse jusqu'à la tuile, qu'il atteint au moment du relais. */
export const panToTile = (f) => easeInOutQuint((f - DIVE.start) / (DIVE.handoff - DIVE.start));

/** Le reste de la scène 3 : échelle qui part à l'infini — il passe derrière la caméra. */
export const contentScale = (f) => 1 / (1 - 0.97 * easeInOutQuint((f - 454) / 26));

/** Style exact de la tuile grise, partagé pour que le relais soit invisible. */
export const GREY_TILE = {
  border: '#34423c',
  top: '#1c2521',
  bottom: '#161e1b',
};
