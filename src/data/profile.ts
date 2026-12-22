export const contact = {
  firstName: "Jules",
  lastName: "Clauwaert",
  job: "Développeur web (front & back end)",
  city: "Lille",
  email: "jules.clauwaert@gmail.com",
  age: "31 ans",
  linkedin: "https://linkedin.com/in/jules-clauwaert",
  github: "https://github.com/Salvak613",
};

/** Les "pistes" du Lecteur CD. */
export const passions: { title: string; detail: string; url?: string }[] = [
  {
    title: "Ma musique",
    detail: "À écouter sur Spotify",
    url: "https://open.spotify.com/intl-fr/artist/4yN6CdZ5ucwCBQvxQg2Vwe?trackId=73496YD5dQaAdU2cfAMvYf",
  },
  { title: "Les voyages", detail: "Japon, USA, Brésil..." },
  { title: "Le gaming", detail: "Manette, clavier, et c'est parti" },
];

export const photos = [
  { src: "/img/photos/portrait.jpg", name: "jules.jpg", alt: "Portrait de Jules" },
  { src: "/img/photos/avatar.webp", name: "avatar.bmp", alt: "Portrait illustré de Jules" },
];

/** Raccourcis du bureau qui ouvrent un site dans un nouvel onglet. */
export const shortcuts = [
  { label: "TeeCoach", icon: "/img/icons/teecoach.png", url: "https://www.teecoach.fr" },
  { label: "Echoes", icon: "/img/icons/echoes.png", url: "https://echodust.vercel.app" },
  { label: "Wankul Pocket", icon: "/img/icons/wankul.jpg", url: "https://wankulpocket.fr" },
];

/** `null` = le fond vert d'origine. */
export const wallpapers = [
  { label: "(Aucun)", src: null },
  { label: "Magma", src: "/img/wallpapers/wallpaper-1.webp" },
  { label: "Abysses", src: "/img/wallpapers/wallpaper-2.webp" },
  { label: "Sommets", src: "/img/wallpapers/wallpaper-3.webp" },
];
