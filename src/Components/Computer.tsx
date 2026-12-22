import type { ReactNode } from "react";
import { useViewport } from "../hooks/useViewport";
import styles from "./Computer.module.css";

// En dessous de cette taille, toute la scène (moniteur + écran) rétrécit ensemble.
const DESIGN_WIDTH = 950;
const DESIGN_HEIGHT = 680;

export default function Computer({ children }: { children: ReactNode }) {
  const { width, height, isMobile } = useViewport();
  const scale = isMobile ? 1 : Math.min(1, width / DESIGN_WIDTH, height / DESIGN_HEIGHT);

  return (
    <main className={styles.scene} style={scale < 1 ? { scale: String(scale) } : undefined}>
      <img className={styles.monitor} src="/img/scene/monitor.webp" alt="" />
      <div className={styles.screen}>
        <div className={styles.content}>{children}</div>
      </div>
    </main>
  );
}
