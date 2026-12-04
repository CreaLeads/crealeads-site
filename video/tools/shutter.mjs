/**
 * L'obturateur : les instants échantillonnés pour l'image finale k.
 * La fenêtre est toujours [k − 0,75 ; k] (les 4 sous-images de 120 fps) ;
 * avec plus d'échantillons, on la découpe plus finement sans l'allonger,
 * pour que le flou garde la même longueur d'un passage à l'autre.
 * Renvoie des indices de sous-image N (temps = N / 4), éventuellement fractionnaires.
 */
export function shutter(k, samples = 4) {
  if (samples === 1) return [4 * k];
  return Array.from({ length: samples }, (_, j) => 4 * k - 3 + (3 * j) / (samples - 1));
}
