import type { ComponentType } from "react";
import type { WindowRect } from "../os/Window.tsx";
import CdPlayer from "./CdPlayer.tsx";
import Display from "./Display.tsx";
import Mail from "./Mail.tsx";
import Photos from "./Photos.tsx";
import Projects from "./Projects.tsx";
import Welcome from "./Welcome.tsx";
import WordPad from "./WordPad.tsx";

export type AppId = "welcome" | "projects" | "cv" | "contact" | "photos" | "cd" | "display";

export interface App {
  /** Nom court : bureau, menu Démarrer, barre des tâches. */
  label: string;
  /** Titre de la fenêtre. */
  title: string;
  icon: string;
  /** Position et taille à l'ouverture, en pixels "Windows". */
  rect: WindowRect;
  resizable: boolean;
  Content: ComponentType;
}

export const APPS: Record<AppId, App> = {
  welcome: {
    label: "Bienvenue",
    title: "Bienvenue",
    icon: "/img/icons/computer.png",
    rect: { x: 180, y: 90, width: 400, height: 225 },
    resizable: false,
    Content: Welcome,
  },
  projects: {
    label: "Mes projets",
    title: "Mes projets",
    icon: "/img/icons/projects.png",
    rect: { x: 100, y: 16, width: 560, height: 400 },
    resizable: true,
    Content: Projects,
  },
  cv: {
    label: "Mon CV",
    title: "CV Jules Clauwaert.doc - WordPad",
    icon: "/img/icons/curriculum.png",
    rect: { x: 130, y: 4, width: 500, height: 440 },
    resizable: true,
    Content: WordPad,
  },
  contact: {
    label: "Contact",
    title: "Nouveau message",
    icon: "/img/icons/contact.png",
    rect: { x: 170, y: 24, width: 400, height: 390 },
    resizable: true,
    Content: Mail,
  },
  photos: {
    label: "Photos",
    title: "Visionneuse de photos",
    icon: "/img/icons/pictures.png",
    rect: { x: 220, y: 30, width: 300, height: 390 },
    resizable: true,
    Content: Photos,
  },
  cd: {
    label: "Lecteur CD",
    title: "Lecteur CD",
    icon: "/img/icons/passions.png",
    rect: { x: 330, y: 200, width: 320, height: 240 },
    resizable: false,
    Content: CdPlayer,
  },
  display: {
    label: "Affichage",
    title: "Propriétés d'affichage",
    icon: "/img/icons/computer.png",
    rect: { x: 190, y: 40, width: 320, height: 360 },
    resizable: false,
    Content: Display,
  },
};

/** Les rubriques du portfolio : bureau, menu Démarrer et "tout ouvrir". */
export const PROGRAMS: AppId[] = ["projects", "cv", "contact", "photos", "cd"];
