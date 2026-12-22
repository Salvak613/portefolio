export const profile = {
  before: "Développeur web en alternance chez STJL Loisirs, en formation de ",
  highlight: "concepteur développeur d'applications (CDA)",
  after:
    ". J'y crée des sites vitrines et je développe TeeCoach.fr, de la conception à la mise en ligne.",
};

export const education = [
  {
    title: "Concepteur Développeur d'Applications (CDA)",
    school: "Simplon",
    period: "10/2025 - 04/2027",
    details: ["Formation en cours, en alternance chez STJL Loisirs"],
  },
  {
    title: "Développeur Web et Web Mobile (DWWM)",
    school: "Wild Code School, Lille",
    period: "03/2025 - 08/2025",
    details: [
      "Formation intensive axée sur les technologies web (HTML, CSS, JavaScript, React, Node.js, Git, API REST...)",
      "Réalisation de projets en équipe en méthodologie agile (SCRUM)",
    ],
  },
];

export const skills: { label?: string; value: string }[] = [
  { label: "Technologies", value: "HTML / CSS / JavaScript / React / Node.js / Express / MySQL" },
  { label: "Outils", value: "Git / GitHub / API REST / SQL / Stripe" },
  { label: "IA", value: "Développement assisté par agent (Claude Code)" },
  { label: "Méthodologie", value: "Agile (SCRUM)" },
  { label: "Langues", value: "Anglais courant" },
  { label: "Logiciels", value: "Montage son et vidéo" },
  { value: "Réactivité aux imprévus" },
  { value: "Créativité dans la résolution de problèmes" },
];

export const experiences = [
  {
    role: "DÉVELOPPEUR WEB (ALTERNANCE)",
    company: "STJL LOISIRS",
    period: "10/2025 - En cours",
    tasks: [
      "Conception et développement de sites vitrines",
      "TeeCoach.fr, plateforme de réservation de cours de golf : 120 utilisateurs",
      "React, Express, MySQL : réservation en temps réel, paiement Stripe, messagerie, tableau de bord coach",
      "Espace administrateur : statistiques, validation et abonnements des coachs, support",
    ],
  },
  {
    role: "OPÉRATEUR POLYVALENT",
    company: "MS GAME (EVA Lille)",
    period: "Lille, France | 10/2022 - 10/2024",
    tasks: [
      "Accompagnement des clients lors des sessions de jeu VR",
      "Gestion du bar et de l'accueil",
      "Amélioration de l'expérience compétitive e-sport",
    ],
  },
  {
    role: "ASSISTANT RH",
    company: "AUCHAN CENTRALE D'ACHAT",
    period: "Villeneuve d'Ascq, France | 03/2022 - 06/2022",
    tasks: [
      "Gestion des contrats et des RH intérimaires",
      "Rédaction des bons de commande à destination des agences d'intérim",
      "Traitement journalier de la boîte mail du centre de gestion",
    ],
  },
  {
    role: "OPÉRATEUR DE SAISIE",
    company: "GROUPE BERNARD",
    period: "Marcq-en-Barœul, France | 05/2021 - 01/2022",
    tasks: [
      "Saisie informatique des dossiers de remboursement client",
      "Analyse des dossiers médicaux pour une prise en charge rapide",
      "Vérification des dossiers validés pour correction d'erreurs",
    ],
  },
  {
    role: "GESTIONNAIRE D'ARCHIVES ET SECRÉTARIAT",
    company: "DIRECCTE",
    period: "Lille, France | 09/2020 - 12/2020",
    tasks: [
      "Mise en archive informatique des dossiers papier 2000-2015 de la DIRECCTE",
      "Réception, suivi et envoi des dossiers des gestionnaires IAE",
      "Réception et distribution des courriers",
    ],
  },
  {
    role: "ASSISTANT ADV",
    company: "PROSERVIA",
    period: "Villeneuve d'Ascq, France | 10/2018 - 05/2020",
    tasks: [
      "Recevoir et gérer simultanément de multiples dossiers client confidentiels de façon autonome",
      "Saisie administrative et technique des ventes commerciales",
      "Mise en place informatique des projets clients",
    ],
  },
];
