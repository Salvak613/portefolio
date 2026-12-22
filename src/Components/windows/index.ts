import type { ComponentType } from "react";
import type { WindowRect } from "../Window.tsx";
import Contact from "./Contact.tsx";
import CurriculumVitae from "./CurriculumVitae.tsx";
import Passions from "./Passions.tsx";
import Pictures from "./Pictures.tsx";
import Portfolio from "./Portfolio.tsx";

export type WindowId = "portfolio" | "cv" | "contact" | "pictures" | "passions";

interface WindowDefinition {
  id: WindowId;
  title: string;
  menuLabel: string;
  icon: string;
  /** Position et taille à l'ouverture, en pixels dans l'écran. */
  rect: WindowRect;
  mobileHeight: string;
  Content: ComponentType;
}

// L'ordre est celui du menu Start, et l'empilement quand on ouvre tout d'un coup.
export const WINDOWS: WindowDefinition[] = [
  {
    id: "portfolio",
    title: "Portfolio",
    menuLabel: "Portfolio",
    icon: "/img/icons/projects.png",
    rect: { x: 548, y: 10, width: 300, height: 350 },
    mobileHeight: "max(400px, 60svh)",
    Content: Portfolio,
  },
  {
    id: "cv",
    title: "Curriculum Vitae",
    menuLabel: "Curriculum",
    icon: "/img/icons/curriculum.png",
    rect: { x: 130, y: 0, width: 400, height: 410 },
    mobileHeight: "max(400px, 80svh)",
    Content: CurriculumVitae,
  },
  {
    id: "contact",
    title: "Contact",
    menuLabel: "Contact",
    icon: "/img/icons/contact.png",
    rect: { x: 20, y: 50, width: 230, height: 230 },
    mobileHeight: "230px",
    Content: Contact,
  },
  {
    id: "pictures",
    title: "Pictures",
    menuLabel: "Pictures",
    icon: "/img/icons/pictures.png",
    rect: { x: 530, y: 290, width: 310, height: 250 },
    mobileHeight: "250px",
    Content: Pictures,
  },
  {
    id: "passions",
    title: "Passions",
    menuLabel: "Passions",
    icon: "/img/icons/passions.png",
    rect: { x: 50, y: 400, width: 300, height: 140 },
    mobileHeight: "150px",
    Content: Passions,
  },
];
