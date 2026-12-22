export interface Project {
  name: string;
  title: string;
  /** Moment de la formation et année, affichés dès la liste des projets. */
  stage: string;
  year: number;
  url?: string;
  /** La fiche : ce qui était demandé, le temps passé, l'équipe et les outils. */
  briefLabel?: string;
  brief: string;
  duration: string;
  team: string;
  tech: string[];
  /** Une entrée = un paragraphe. */
  description: string[];
  /** Liste « Ce que j'ai construit », pour les projets à mettre en avant. */
  highlights?: string[];
  /** Précision affichée à la fin de la fiche. */
  note?: string;
  media: { type: "image"; src: string } | { type: "video"; src: string; poster: string };
}

// Du plus récent au plus ancien.
export const projects: Project[] = [
  {
    name: "TeeCoach",
    title: "Projet 7 - TeeCoach",
    stage: "CDA · en alternance",
    year: 2026,
    url: "https://www.teecoach.fr/",
    briefLabel: "Mission",
    brief: "Concevoir et développer la plateforme de réservation de STJL Loisirs",
    duration: "En cours",
    team: "En solo",
    tech: ["React", "Express", "MySQL", "JWT", "Stripe", "Cloudinary", "Brevo", "Render"],
    description: [
      "Mon plus gros projet à ce jour : une plateforme où les golfeurs réservent leurs cours et où les enseignants pilotent leur activité, avec déjà 120 utilisateurs. J'y travaille sur toute la chaîne, de la conception à la mise en ligne, et la plateforme continue d'évoluer.",
    ],
    highlights: [
      "Trois espaces distincts : joueur, coach et administration",
      "Réservation sur les créneaux réellement disponibles, paiement en ligne avec Stripe ou sur place, remboursement automatique en cas d'annulation dans les délais",
      "Messagerie intégrée et rappels avant chaque cours",
      "Pour les coachs : agenda en temps réel, tableau de bord et suivi de chaque élève",
      "Pour l'administration : statistiques, validation des nouveaux coachs, gestion des coachs et de leurs abonnements, support par messagerie",
      "Comptes sécurisés : sessions JWT, vérification de l'e-mail, réinitialisation du mot de passe",
      "Un front React, une API Express et une base MySQL, avec des services dédiés pour les images et les e-mails",
    ],
    note: "Un produit réel, mené en alternance : des comptes, des paiements et des données personnelles à protéger.",
    media: { type: "image", src: "/img/projects/teecoach.webp" },
  },
  {
    name: "Wankul Pocket",
    title: "Projet 6 - Wankul Pocket",
    stage: "DWWM · projet final",
    year: 2025,
    url: "https://wankulpocket.fr/",
    brief: "Un site full stack avec un CRUD complet, en méthode agile",
    duration: "1 mois et demi",
    team: "3 personnes",
    tech: ["Next.js", "React", "NextAuth", "Figma"],
    description: [
      "Wankul Pocket, c'est un jeu de cartes à collectionner en ligne autour de l'univers Wankul. On se connecte avec son compte Google, on ouvre des boosters avec une monnaie virtuelle, et la collection se remplit au fil des tirages.",
      "Collectionner tout seul, c'est moins drôle : on peut donc ajouter des amis, aller voir leurs cartes, leur proposer des échanges, et accomplir des quêtes pour regagner de quoi ouvrir d'autres boosters.",
      "Nous avons conçu le projet de bout en bout : les maquettes sur Figma, la conception de la base de données, puis le développement et la mise en ligne.",
    ],
    note: "Projet étudiant non officiel, sans but lucratif et sans lien avec Wankul.",
    media: { type: "image", src: "/img/projects/wankul.webp" },
  },
  {
    name: "Echoes",
    title: "Projet 5 - Echoes",
    stage: "DWWM · 4e mois",
    year: 2025,
    url: "https://echodust.vercel.app/",
    brief: "Checkpoint : un site full stack avec un CRUD complet",
    duration: "2 jours et demi",
    team: "En solo",
    tech: ["Next.js", "MySQL", "NextAuth"],
    description: [
      "Echoes, c'est un blog à plusieurs voix. Chaque « écho » est un texte accompagné d'une animation en pixel art, d'une phrase à retenir et d'une musique lofi qui donne le ton.",
      "Les échos publics se parcourent librement. Une fois connecté, on écrit les siens, on choisit de les partager ou de les garder pour soi, on aime ceux des autres, et on peut retoucher sa collection à tout moment.",
    ],
    media: { type: "image", src: "/img/projects/echoes.webp" },
  },
  {
    name: "Le Chineur",
    title: "Projet 4 - Le Chineur",
    stage: "DWWM · 3e mois",
    year: 2025,
    brief: "Un site front-end fonctionnel, avec au moins un appel à une API",
    duration: "1 mois",
    team: "4 personnes",
    tech: ["API Spotify", "Spotify Web Playback SDK"],
    description: [
      "La recherche de Spotify favorise les artistes déjà populaires, selon des critères qu'on ne voit pas. Avec Le Chineur, on a détourné le système pour aller dénicher les petits.",
      "On se connecte à son compte Spotify, on dépose jusqu'à cinq tags dans la bulle à idées, on choisit le niveau de popularité, et la musique démarre dans un lecteur intégré, avec la fiche de l'artiste et les favoris pour garder ses trouvailles.",
    ],
    note: "Pas de version en ligne : la vidéo montre le site en fonctionnement.",
    media: { type: "video", src: "/video/chineur.mp4", poster: "/img/projects/chineur.webp" },
  },
  {
    name: "EfDouze",
    title: "Projet 3 - EfDouze",
    stage: "DWWM · 3e mois",
    year: 2025,
    url: "https://efdouze.netlify.app/",
    brief: "Un petit jeu en React, plus ou moins en rapport avec le développement",
    duration: "2 jours",
    team: "3 personnes",
    tech: ["React", "React Router"],
    description: [
      "Un jeu d'énigmes dont la règle tient en une ligne : trouver le mot de passe. Les indices sont rares, et une barre de progression montre le chemin parcouru.",
      "Le début se laisse faire, même s'il est parfois tordu. Ensuite, il faut penser autrement et fouiller un peu. Le nom du jeu n'est d'ailleurs pas là par hasard… Et c'est encore mieux à plusieurs.",
    ],
    media: { type: "image", src: "/img/projects/efdouze.webp" },
  },
  {
    name: "FBI Control Panel",
    title: "Projet 2 - FBI Control Panel",
    stage: "DWWM · 2e mois",
    year: 2025,
    url: "https://fbicontrolpannel.netlify.app/",
    brief: "Découvrir React et les appels à une API",
    duration: "7 heures",
    team: "En solo",
    tech: ["React", "React Router", "API publique du FBI"],
    description: [
      "Un vieux moniteur, un bouton « Random Wanted », et un avis de recherche tiré au hasard parmi ceux que publie le FBI.",
      "Le bouton « Full Case » ouvre le dossier façon document confidentiel : description, alias, chefs d'accusation. Les plus curieux chercheront le mot de passe du terminal caché.",
    ],
    note: "Avec l'opérateur Orange, les avis de recherche ne se chargent pas.",
    media: { type: "image", src: "/img/projects/fbi.webp" },
  },
  {
    name: "PokeClicker",
    title: "Projet 1 - PokeClicker",
    stage: "DWWM · 1er mois",
    year: 2025,
    url: "https://salvak613.github.io/lille-js-pokeclicker/",
    brief: "Un site en JavaScript sans framework, sur un thème au choix parmi six (ici, le « clicker »)",
    duration: "2 semaines",
    team: "3 personnes",
    tech: ["HTML", "CSS", "JavaScript"],
    description: [
      "Un petit dresseur marche tout seul, un pas par seconde, et attrape un Pokémon tous les dix pas. Cliquer sur lui le fait avancer plus vite.",
      "Le Pokédex se remplit de Kanto à Johto, jusqu'à 251 Pokémon et leurs versions shiny. Des objets actifs pendant une minute accélèrent la marche ou forcent un peu la chance, et la partie est sauvegardée dans le navigateur.",
    ],
    media: { type: "image", src: "/img/projects/pokeclicker.webp" },
  },
];
