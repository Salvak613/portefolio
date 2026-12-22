import type { ReactNode } from "react";
import { useViewport } from "../hooks/useViewport";
import styles from "./Computer.module.css";
import { MONITOR } from "./monitor";

interface ComputerProps {
  /** L'écran remplit la fenêtre du navigateur. */
  expanded: boolean;
  powered: boolean;
  onPowerButton: () => void;
  children: ReactNode;
}

function sceneScale(width: number, height: number, expanded: boolean) {
  const { screen } = MONITOR;
  if (expanded) return Math.min(width / (screen.width + 16), height / (screen.height + 16));
  const fit = Math.min(width / (screen.width + 100), height / (screen.height + 80));
  // Sur les grands écrans, la composition grandit comme si on restait en 1920×1080.
  const grow = Math.max(1, Math.min(width / 1920, height / 1080));
  return Math.min(fit, grow);
}

export default function Computer({ expanded, powered, onPowerButton, children }: ComputerProps) {
  const { width, height, isMobile } = useViewport();
  const { zoom, hole, power, screen } = MONITOR;
  const scale = isMobile ? 1 : sceneScale(width, height, expanded);

  // Le centre de l'ouverture du moniteur est placé au centre de la page.
  const center = { x: hole.x + hole.w / 2, y: hole.y + hole.h / 2 };
  const at = (x: number, y: number) => ({
    left: `calc(50% + ${(x - center.x) * zoom}px)`,
    top: `calc(50% + ${(y - center.y) * zoom}px)`,
  });

  return (
    <main className={styles.scene} style={scale !== 1 ? { scale: String(scale) } : undefined}>
      <img
        className={styles.monitor}
        src={MONITOR.src}
        alt=""
        style={{
          ...at(0, 0),
          width: MONITOR.width * zoom,
          height: MONITOR.height * zoom,
        }}
      />
      <button
        type="button"
        className={`${styles.power} ${powered ? styles.lit : ""}`}
        style={{ ...at(power.x, power.y), width: power.w * zoom, height: power.h * zoom }}
        aria-label={powered ? "Éteindre l'ordinateur" : "Allumer l'ordinateur"}
        title={powered ? "Éteindre" : "Allumer"}
        onClick={onPowerButton}
      />
      <div
        className={styles.screen}
        style={isMobile ? undefined : { width: screen.width, height: screen.height }}
      >
        {powered ? (
          <div className={styles.powerOn}>
            <div className={styles.content}>
              <div className={styles.os}>{children}</div>
            </div>
          </div>
        ) : (
          <button type="button" className={styles.off} aria-label="Allumer l'écran" onClick={onPowerButton} />
        )}
      </div>
    </main>
  );
}
