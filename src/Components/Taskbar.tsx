import { useEffect, useRef, useState } from "react";
import { wallpapers } from "../data/profile";
import Clock from "./Clock.tsx";
import { WINDOWS, type WindowId } from "./windows";
import styles from "./Taskbar.module.css";

interface TaskbarProps {
  onOpenWindow: (id: WindowId) => void;
  onChangeWallpaper: (src: string | null) => void;
}

type Menu = "start" | "wallpaper";

export default function Taskbar({ onOpenWindow, onChangeWallpaper }: TaskbarProps) {
  const [menu, setMenu] = useState<Menu | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggle = (next: Menu) => setMenu((current) => (current === next ? null : next));

  // Comme sous Windows : clic ailleurs ou Échap ferme le menu.
  useEffect(() => {
    if (!menu) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setMenu(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menu]);

  return (
    <nav ref={navRef} className={styles.taskbar}>
      <button
        type="button"
        className={styles.startButton}
        aria-expanded={menu === "start"}
        onClick={() => toggle("start")}
      >
        <img src="/img/icons/windows.png" alt="" />
        <span>Start</span>
      </button>
      {menu === "start" && (
        <ul className={`${styles.menu} ${styles.startMenu}`}>
          {WINDOWS.map(({ id, menuLabel, icon }) => (
            <li key={id}>
              <button
                type="button"
                className={styles.menuItem}
                onClick={() => {
                  onOpenWindow(id);
                  setMenu(null);
                }}
              >
                <img src={icon} alt="" />
                {menuLabel}
              </button>
            </li>
          ))}
        </ul>
      )}

      <button
        type="button"
        className={styles.wallpaperButton}
        aria-label="Changer le fond d'écran"
        aria-expanded={menu === "wallpaper"}
        onClick={() => toggle("wallpaper")}
      >
        <img src="/img/icons/pictures.png" alt="" />
      </button>
      {menu === "wallpaper" && (
        <ul className={`${styles.menu} ${styles.wallpaperMenu}`}>
          {wallpapers.map(({ label, src }) => (
            <li key={label}>
              <button
                type="button"
                className={styles.menuItem}
                onClick={() => {
                  onChangeWallpaper(src);
                  setMenu(null);
                }}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>
      )}

      <Clock />
    </nav>
  );
}
