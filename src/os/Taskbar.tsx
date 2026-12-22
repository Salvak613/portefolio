import { Fragment, useEffect, useRef, useState } from "react";
import { APPS, PROGRAMS, type AppId } from "../apps/registry";
import Clock from "./Clock.tsx";
import Glyph from "./glyphs.tsx";
import styles from "./Taskbar.module.css";
import VolumeControl from "./VolumeControl.tsx";
import win from "./win95.module.css";
import type { OpenWindow } from "./windowManager";

interface TaskbarProps {
  windows: OpenWindow[];
  activeId: AppId | null;
  onTaskClick: (id: AppId) => void;
  onOpen: (id: AppId) => void;
  onShutdown: () => void;
  expanded: boolean;
  /** Absent sur mobile, où l'écran occupe déjà toute la page. */
  onToggleExpanded?: () => void;
}

export default function Taskbar({
  windows,
  activeId,
  onTaskClick,
  onOpen,
  onShutdown,
  expanded,
  onToggleExpanded,
}: TaskbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Comme sous Windows : clic ailleurs ou Échap ferme le menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const item = (label: string, icon: string, action: () => void) => (
    <li>
      <button
        type="button"
        className={styles.menuItem}
        onClick={() => {
          setMenuOpen(false);
          action();
        }}
      >
        <img src={icon} alt="" />
        {label}
      </button>
    </li>
  );

  return (
    <footer className={styles.taskbar}>
      <div ref={menuRef}>
        <button
          type="button"
          className={styles.start}
          aria-label="Démarrer"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <img src="/img/icons/windows.png" alt="" />
          <span>Démarrer</span>
        </button>
        {menuOpen && (
          <nav className={styles.menu} aria-label="Menu Démarrer">
            <div className={styles.banner}>
              <b>Jules</b> 95
            </div>
            <ul>
              {PROGRAMS.map((id) => (
                <Fragment key={id}>{item(APPS[id].label, APPS[id].icon, () => onOpen(id))}</Fragment>
              ))}
              <li role="separator" className={win.separator} />
              {item(APPS.display.label, APPS.display.icon, () => onOpen("display"))}
              {item(APPS.welcome.label, APPS.welcome.icon, () => onOpen("welcome"))}
              <li role="separator" className={win.separator} />
              {item("Arrêter...", "/img/icons/computer.png", onShutdown)}
            </ul>
          </nav>
        )}
      </div>

      <div className={styles.tasks}>
        {windows.map(({ id }) => (
          <button
            key={id}
            type="button"
            className={styles.task}
            aria-pressed={activeId === id}
            onClick={() => onTaskClick(id)}
          >
            <img src={APPS[id].icon} alt="" />
            <span>{APPS[id].label}</span>
          </button>
        ))}
      </div>

      <div className={styles.tray}>
        {onToggleExpanded && (
          <button
            type="button"
            aria-label={expanded ? "Revenir à la chambre" : "Agrandir l'écran"}
            title={expanded ? "Revenir à la chambre" : "Agrandir l'écran"}
            aria-pressed={expanded}
            onClick={onToggleExpanded}
          >
            <Glyph name="zoom" />
          </button>
        )}
        <VolumeControl />
        <Clock />
      </div>
    </footer>
  );
}

