import { useState } from "react";
import { contact } from "../data/profile";
import { useViewport } from "../hooks/useViewport";
import { useOs } from "../os/OsContext";
import win from "../os/win95.module.css";
import styles from "./Welcome.module.css";
import { isWelcomeHidden, setWelcomeHidden } from "./welcomePreference";

export default function Welcome() {
  const { open, close } = useOs();
  const { isMobile } = useViewport();
  const [showOnStartup, setShowOnStartup] = useState(() => !isWelcomeHidden());

  return (
    <div className={styles.welcome}>
      <h2>
        Bienvenue sur <b>Jules</b> 95
      </h2>
      <p>
        Je suis {contact.firstName} {contact.lastName}, {contact.job.toLowerCase()} à {contact.city}.
        Par où commencer ?
      </p>
      <div className={styles.actions}>
        <button type="button" className={win.button} onClick={() => open("projects")}>
          Voir mes projets
        </button>
        <button type="button" className={win.button} onClick={() => open("cv")}>
          Lire mon CV
        </button>
        <button type="button" className={win.button} onClick={() => open("contact")}>
          Me contacter
        </button>
      </div>
      <p className={`${win.sunken} ${styles.tip}`}>
        {isMobile
          ? "Pour une expérience plus immersive, visitez ce site sur un ordinateur."
          : "Le saviez-vous ? Le bouton d'alimentation de l'ordinateur, sous l'écran, fonctionne vraiment."}
      </p>
      <div className={styles.footer}>
        <label>
          <input
            type="checkbox"
            checked={showOnStartup}
            onChange={(event) => {
              setShowOnStartup(event.target.checked);
              setWelcomeHidden(!event.target.checked);
            }}
          />
          Afficher au démarrage
        </label>
        <button type="button" className={win.button} onClick={() => close("welcome")}>
          OK
        </button>
      </div>
    </div>
  );
}
