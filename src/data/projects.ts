export interface Project {
  title: string;
  url?: string;
  /** Une entrée = une ligne. */
  description: string[];
  media: { type: "image" | "video"; src: string };
}

// Du plus récent au plus ancien.
export const projects: Project[] = [
  {
    title: "Projet 6 - Wankul Pocket",
    url: "https://wankulpocket.fr/",
    description: [
      "Contexte : 1 mois 1/2 pour créer un site full stack en méthode agile avec CRUD complet. Nous étions un groupe de 3. Wankul Pocket est un site de cartes à collectionner Wankul, permettant via un compte en ligne d'ouvrir des boosters avec une monnaie virtuelle, de collectionner des cartes, d'ajouter des amis, de consulter leur collection, d'échanger des cartes avec eux et d'accomplir des quêtes pour gagner plus de monnaie.",
    ],
    media: { type: "image", src: "/img/projects/wankul.webp" },
  },
  {
    title: "Projet 5 - Echoes",
    url: "https://echodust.vercel.app/",
    description: [
      "Contexte : confirmation des acquis lors d'un checkpoint de 2 jours 1/2 en solo. Il était demandé de créer un site full stack avec un CRUD complet. Pour ce projet, je suis donc parti sur du Next.js avec une base de données MySQL. Echoes est un site blog/réseau social où l'on peut partager des publications accompagnées d'« échoes », de petites bannières animées en pixel art auxquelles on ajoute du texte et de la musique lofi pour illustrer son article. Vous pouvez regarder les échoes publics et vous connecter à votre compte pour en créer vous-même, décider s'ils sont publics ou non, liker et consulter ceux que vous aimez, et bien sûr modifier votre collection à tout moment.",
    ],
    media: { type: "image", src: "/img/projects/echoes.webp" },
  },
  {
    title: "Projet 4 - Le Chineur",
    description: [
      "Contexte : 1 mois pour créer un site fonctionnel basé sur le front avec une ou plusieurs utilisations d'un fetch.",
      "Pour ce projet nous étions 4 et nous sommes partis sur un site qui se sert de l'API Spotify. Le principe est simple : détourner l'algorithme de recherche de Spotify, qui se base sur des critères cachés de popularité, pour axer la recherche sur les petits artistes.",
      "Il est possible de se connecter à son compte Spotify, de faire une recherche basée sur des tags que l'on placera dans la bulle d'idée centrale et sur un filtre de popularité. Une deuxième page nous affiche un player SDK Spotify, avec toutes les infos et la navigation nécessaires pour écouter une playlist automatique, ajouter des morceaux à ses favoris, etc. (cf. vidéo ci-dessous)",
    ],
    media: { type: "video", src: "/video/chineur.mp4" },
  },
  {
    title: "Projet 3 - EfDouze",
    url: "https://efdouze.netlify.app/",
    description: [
      "Contexte : 2 jours pour faire un petit jeu en React en rapport plus ou moins avec le dev.",
      "Nous avons donc un jeu d'énigmes dont le but est tout simplement de trouver le mot de passe. Très peu d'indices, le but étant de bûcher ensemble sur chacune d'entre elles. Le début est facile, parfois tordu. Plus vous avancez, plus il faudra penser outside the box et fouiller un peu.",
    ],
    media: { type: "image", src: "/img/projects/efdouze.webp" },
  },
  {
    title: "Projet 2 - FBI Control Panel",
    url: "https://fbicontrolpannel.netlify.app/",
    description: [
      "Contexte : 2e mois de formation, 7 heures pour créer un site. Apprendre les fetchs et React. Attention, le fetch ne fonctionne pas chez l'opérateur Orange.",
    ],
    media: { type: "image", src: "/img/projects/fbi.webp" },
  },
  {
    title: "Projet 1 - PokeClicker",
    url: "https://salvak613.github.io/lille-js-pokeclicker/",
    description: [
      "Contexte : 1er mois de formation, 2 semaines pour créer un site en JS vanilla parmi 6 thèmes proposés. Thème choisi : Clicker.",
    ],
    media: { type: "image", src: "/img/projects/pokeclicker.webp" },
  },
];
