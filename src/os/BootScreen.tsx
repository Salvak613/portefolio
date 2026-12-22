import { useEffect, useState } from "react";
import { skills } from "../data/cv";
import { contact } from "../data/profile";
import styles from "./BootScreen.module.css";

const BIOS_LINES = [
  "Jules BIOS v1.0",
  `Processeur : ${contact.job}`,
  "Mémoire : 640 K ....... OK",
  " ",
  "Détection des compétences :",
  ...skills
    .filter((skill) => skill.label === "Technologies" || skill.label === "Outils")
    .map((skill) => `  ${skill.value} ... OK`),
  " ",
  "Chargement de Jules 95...",
];

const LINE_DELAY = 170;
const SPLASH_DURATION = 2400;

/** Faux démarrage : le BIOS, puis l'écran d'accueil. Un clic ou une touche le passe. */
export default function BootScreen({ onDone }: { onDone: () => void }) {
  const [shown, setShown] = useState(1);
  const splash = shown > BIOS_LINES.length;

  useEffect(() => {
    const timer = setTimeout(
      () => (splash ? onDone() : setShown((count) => count + 1)),
      splash ? SPLASH_DURATION : LINE_DELAY,
    );
    return () => clearTimeout(timer);
  }, [shown, splash, onDone]);

  useEffect(() => {
    const skip = (event: KeyboardEvent) => {
      // Les raccourcis du navigateur (F5, Ctrl+R...) gardent leur effet.
      if (event.ctrlKey || event.metaKey || event.altKey || /^F\d+$/.test(event.key)) return;
      event.preventDefault();
      onDone();
    };
    window.addEventListener("keydown", skip);
    return () => window.removeEventListener("keydown", skip);
  }, [onDone]);

  return (
    // Le focus quitte le bouton d'alimentation, sinon Espace ou Entrée l'actionnerait aussi.
    <button type="button" autoFocus className={splash ? styles.splash : styles.bios} onClick={onDone}>
      {splash ? (
        <>
          <span className={styles.logo}>
            <b>Jules</b> 95
          </span>
          <span className={styles.subtitle}>Portfolio de {contact.firstName} {contact.lastName}</span>
          <span className={styles.progress} />
        </>
      ) : (
        <span className={styles.lines}>{BIOS_LINES.slice(0, shown).join("\n")}</span>
      )}
      <span className={styles.skip}>Cliquez pour passer</span>
    </button>
  );
}
