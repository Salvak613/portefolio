import { useState } from "react";
import { useViewport } from "../hooks/useViewport";
import styles from "./MobileWarning.module.css";

export default function MobileWarning() {
  const { isMobile } = useViewport();
  // Une fois fermé, l'avertissement ne revient pas (sur mobile, "resize" se déclenche souvent).
  const [dismissed, setDismissed] = useState(false);

  if (!isMobile || dismissed) return null;

  return (
    <div className={styles.warning} role="alertdialog" aria-label="Avertissement">
      <div className={styles.titleBar}>WARNING</div>
      <p>Pour une expérience plus immersive, il est préférable de visiter ce site sur un desktop.</p>
      <button type="button" className={styles.okButton} onClick={() => setDismissed(true)}>
        OK
      </button>
    </div>
  );
}
