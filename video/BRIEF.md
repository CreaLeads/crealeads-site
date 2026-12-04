# Brief — vidéo de présentation CreaLeads.ai (v2, novembre 2026)

Motion design réseaux sociaux, 1080 × 1920, 30 fps, 40 s (1200 images). HTML/CSS/JS + Playwright + ffmpeg,
primitives écrites à la main (`src/motion.js`). Les primitives, l'outillage de rendu et le flou ne se réécrivent pas.

## Règle de véracité — elle prime sur tout le reste

CreaLeads apporte des **demandes** et empêche qu'elles se perdent. Il ne signe pas les chantiers : c'est
l'artisan qui signe.

Interdit, même en « données de démonstration » :
- tout montant de chiffre d'affaires signé ou généré ;
- toute mention de chantier obtenu, décroché ou remporté ;
- tout taux de conversion ou de transformation ;
- toute promesse de volume (« X leads par mois ») ;
- le mot « garanti ».

Autorisé, parce que vérifiable : le nombre de demandes reçues, le délai de première réponse, le fait qu'une
relance part automatiquement, l'état d'une campagne. Toute donnée affichée porte la mention
« démonstration », lisible. Aucun plan ne doit laisser croire que l'app apporte un chantier signé.

## Charte (variante sombre)

Fond `#0A0F0D` · élevé `#121A17` · vert marque `#40CE9B` · vert clair `#A6EBD0` · blanc `#F2F6F4` ·
gris `#7D8F87` · rouge `#DC5B4A` (une seule fois, scène 3). Inter variable, 400 à 900, −0.02 à −0.04 em
sur les gros titres.

## Règles d'animation

Rien de linéaire. Entrée easeOutExpo 18–24 images, sortie easeInExpo 10–14. Cartes et interface en backOut,
dépassement de 2 à 4 %. Ombre décalée, lueur en retard de 3 images. Texte révélé par masque qui monte, mot
par mot, 4 images d'écart, jamais de fondu. Jamais deux éléments sur la même image, 3 à 5 images entre
chaque. Transitions : masque circulaire, balayage ou zoom traversant — jamais de coupe ni de fondu. Trois
profondeurs en permanence, caméra toujours en mouvement, un temps fort toutes les 20 à 25 images.

## Storyboard

1. **0 → 150 · l'accroche.** Noir, une lueur verte naît au centre et grandit. « Ce n'est pas le travail qui
   manque. » mot par mot ; plus bas, plus petit : « C'est le temps de rappeler. » Temps mort 20 images, masque
   circulaire vers la scène 2.
2. **150 → 330 · le téléphone.** Un téléphone au centre, écran noir. Il vibre trois fois, espacées (rotation
   ±1.5° amortie en spring). À chaque vibration une pastille grise apparaît et s'éteint ; à la troisième, trois
   pastilles restent, grises, immobiles. Texte bas : « Trois demandes. Vous êtes sur un toit. » Sortie : les
   pastilles tombent une par une, stagger inverse.
3. **330 → 480 · ce qui se perd.** Trois lignes empilées, icône dessinée au trait : « Un numéro jamais
   rappelé » · « Un devis parti, jamais relancé » · « Une campagne à l'arrêt pendant six jours ». La troisième
   passe brièvement en `#DC5B4A` puis revient au gris — seul rouge de la vidéo.
4. **480 → 760 · la chaîne (le cœur).** Cinq blocs : DEMANDE → QUALIFIÉE → RENDEZ-VOUS → DEVIS → CHANTIER.
   Les quatre premiers en vert, pleinement allumés. CHANTIER arrive en dernier, gris-vert, avec un badge
   « bientôt » qui atterrit en spring : visible, visiblement inactif. backOut, lueur +3 images, trait lumineux
   qui pulse à l'arrivée, impulsion finale en 25 images. Texte : « Du premier contact au chantier. »
5. **760 → 950 · le produit.** La chaîne se replie en fenêtre de tableau de bord. Compteurs chiffre par
   chiffre : « 43 demandes » et « 2 min de délai de réponse ». Trois contacts glissent du bas (stagger 5 images),
   étiquettes d'état en backOut : « RDV mardi 14h », « Devis envoyé », « Relance J+7 ». En bas à droite, petit
   mais lisible : « données de démonstration ».
6. **950 → 1080 · la zone.** Carte d'Île-de-France au trait ; des dizaines d'épingles grises, puis toutes
   disparaissent sauf une, qui grandit en backOut et pulse. « Dix artisans accompagnés. Pas cinquante. »
   (Pas « un seul par métier et par zone » : ce n'est pas un engagement contractuel pris aujourd'hui.)
7. **1080 → 1200 · la signature.** Balayage vertical vers un vert profond. « CreaLeads.ai » en 900, masque,
   lueur qui gonfle puis se stabilise. Dessous : « Plus une demande ne se perd. » La lueur respire jusqu'au bout.

## Voix off (ElevenLabs, homme 50–60 ans, posé, éloquent, moderne)

« Ce n'est pas le travail qui manque. C'est le temps de rappeler.
Un numéro jamais rappelé. Un devis jamais relancé. Une campagne à l'arrêt, et personne ne l'a vu.
CreaLeads prend la demande, la qualifie, pose le rendez-vous et envoie le devis. La signature, elle, reste
la vôtre.
CreaLeads point A I. Plus une demande ne se perd. »

## Critères

Flou visible sur tout arrêt sur image en mouvement rapide. Aucune image identique à la précédente. Aucun
élément simultané à un autre. Compréhensible son coupé. Aucun plan ne laisse croire que l'app apporte un
chantier signé.
