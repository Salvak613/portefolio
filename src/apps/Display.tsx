import { useState } from "react";
import { wallpapers } from "../data/profile";
import { useOs } from "../os/OsContext";
import win from "../os/win95.module.css";
import styles from "./Display.module.css";

export default function Display() {
  const { wallpaper, setWallpaper, close } = useOs();
  const [selected, setSelected] = useState(wallpaper);

  return (
    <div className={styles.display}>
      <div className={styles.monitor} aria-hidden="true">
        <div
          className={styles.screen}
          style={selected ? { backgroundImage: `url(${selected})` } : undefined}
        />
      </div>

      <p className={styles.caption}>Papier peint :</p>
      <ul className={`${win.sunken} ${styles.list}`}>
        {wallpapers.map(({ label, src }) => (
          <li key={label}>
            <button type="button" aria-pressed={selected === src} onClick={() => setSelected(src)}>
              {label}
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.actions}>
        <button
          type="button"
          className={win.button}
          onClick={() => {
            setWallpaper(selected);
            close("display");
          }}
        >
          OK
        </button>
        <button type="button" className={win.button} onClick={() => close("display")}>
          Annuler
        </button>
        <button
          type="button"
          className={win.button}
          disabled={selected === wallpaper}
          onClick={() => setWallpaper(selected)}
        >
          Appliquer
        </button>
      </div>
    </div>
  );
}
