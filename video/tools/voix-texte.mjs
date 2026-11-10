/**
 * Le texte de la voix off (brief v2, texte exact), phrase par phrase.
 * [début, fin] en secondes, calés sur les scènes. La scène 2 (le téléphone qui
 * vibre) et les scènes 5–6 restent sans voix : le texte n'en prévoit pas.
 */
export const SCRIPT = [
  [0.6, 2.7, "Ce n'est pas le travail qui manque."], // scène 1, la grande phrase
  [2.9, 4.8, "C'est le temps de rappeler."], // la petite, plus bas
  [10.4, 13.9, 'Un numéro jamais rappelé. Un devis jamais relancé.'], // dès le balayage vers la scène 3
  [14.0, 16.6, "Une campagne à l'arrêt, et personne ne l'a vu."], // la ligne rouge
  [16.8, 21.9, 'CreaLeads prend la demande, la qualifie, pose le rendez-vous et envoie le devis.'], // scène 4, les blocs
  [22.2, 25.0, 'La signature, elle, reste la vôtre.'], // CHANTIER « bientôt »
  [36.6, 39.7, 'CreaLeads point A I. Plus une demande ne se perd.'], // scène 7, la signature
];
