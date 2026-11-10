/**
 * Vérifie la partition : aucune image où deux éléments arrivent ensemble.
 *   node tools/check.mjs
 */
import { openStage } from './browser.mjs';

const stage = await openStage({ scale: 1 });
const { count, collisions, arrivals } = await stage.page.evaluate(() => window.__cues());
await stage.close();

if (process.argv.includes('--list')) for (const a of arrivals) console.log(String(a.frame).padStart(5), a.name);
console.log(`${count} arrivées déclarées`);
if (collisions.length) {
  for (const [frame, names] of collisions) console.log(`  ✗ image ${frame} : ${names.join(' + ')}`);
  process.exit(1);
}
console.log('  ✓ aucune image avec deux arrivées');
