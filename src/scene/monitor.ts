/** Le moniteur de la chambre. Les positions sont en pixels de l'image. */
export const MONITOR = {
  src: "/img/scene/monitor.webp",
  width: 2735,
  height: 4100,
  /** Agrandissement de l'image à l'affichage. */
  zoom: 2730 / 4100,
  /** Ouverture de l'écran et bouton d'alimentation. */
  hole: { x: 721, y: 1591, w: 1302, h: 924 },
  power: { x: 665, y: 2640, w: 250, h: 62 },
  /** Taille de l'écran affiché dans l'ouverture. */
  screen: { width: 850, height: 600 },
};
