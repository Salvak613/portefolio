import { useState } from "react";
import { photos } from "../data/profile";
import win from "../os/win95.module.css";
import styles from "./Photos.module.css";

export default function Photos() {
  const [index, setIndex] = useState(0);
  const { src, name, alt } = photos[index];
  const move = (step: number) => setIndex((i) => (i + step + photos.length) % photos.length);

  return (
    <div
      className={styles.viewer}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <div className={`${win.sunken} ${styles.frame}`}>
        <img src={src} alt={alt} />
      </div>
      <div className={`${win.toolbar} ${styles.controls}`}>
        <button type="button" className={win.button} onClick={() => move(-1)}>
          Précédente
        </button>
        <button type="button" className={win.button} onClick={() => move(1)}>
          Suivante
        </button>
      </div>
      <div className={win.statusBar}>
        <div className={win.statusCell}>{name}</div>
        <div className={win.statusCell}>
          {index + 1} / {photos.length}
        </div>
      </div>
    </div>
  );
}
