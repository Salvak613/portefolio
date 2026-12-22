import { useEffect, useMemo, useReducer, useState, type MouseEvent } from "react";
import { APPS, PROGRAMS, type AppId } from "../apps/registry";
import { isWelcomeHidden } from "../apps/welcomePreference";
import { useViewport } from "../hooks/useViewport";
import DesktopIcons from "./DesktopIcons.tsx";
import styles from "./Desktop.module.css";
import { OsContext, type Os } from "./OsContext";
import Taskbar from "./Taskbar.tsx";
import win from "./win95.module.css";
import Window from "./Window.tsx";
import { activeWindow, windowsReducer, type OpenWindow } from "./windowManager";

const WALLPAPER_KEY = "jules95.wallpaper";

const initialWindows = (): OpenWindow[] =>
  isWelcomeHidden() ? [] : windowsReducer([], { type: "open", id: "welcome" });

interface DesktopProps {
  onShutdown: () => void;
  onRestart: () => void;
  expanded: boolean;
  onToggleExpanded: () => void;
}

export default function Desktop({ onShutdown, onRestart, expanded, onToggleExpanded }: DesktopProps) {
  const { isMobile } = useViewport();
  const [windows, dispatch] = useReducer(windowsReducer, undefined, initialWindows);
  const [wallpaper, setWallpaper] = useState(() => localStorage.getItem(WALLPAPER_KEY));
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [askShutdown, setAskShutdown] = useState(false);
  const activeId = activeWindow(windows);

  const os = useMemo<Os>(
    () => ({
      open: (id) => dispatch({ type: "open", id }),
      close: (id) => dispatch({ type: "close", id }),
      wallpaper,
      setWallpaper: (src) => {
        if (src) localStorage.setItem(WALLPAPER_KEY, src);
        else localStorage.removeItem(WALLPAPER_KEY);
        setWallpaper(src);
      },
    }),
    [wallpaper],
  );

  const openAll = () => dispatch({ type: "openAll", ids: PROGRAMS });

  useEffect(() => {
    if (!contextMenu && !askShutdown) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setContextMenu(null);
      setAskShutdown(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [contextMenu, askShutdown]);

  const openContextMenu = (event: MouseEvent<HTMLDivElement>) => {
    // Dans une fenêtre, le menu du navigateur reste utile (copier, ouvrir un lien...).
    if ((event.target as Element).closest('[role="dialog"], a')) return;
    event.preventDefault();
    const element = event.currentTarget;
    const box = element.getBoundingClientRect();
    const scale = box.width / element.offsetWidth;
    setContextMenu({
      x: Math.min((event.clientX - box.left) / scale, element.offsetWidth - 170),
      y: Math.min((event.clientY - box.top) / scale, element.offsetHeight - 50),
    });
  };

  const contextItem = (label: string, id: AppId) => (
    <button
      type="button"
      role="menuitem"
      onClick={() => {
        setContextMenu(null);
        os.open(id);
      }}
    >
      {label}
    </button>
  );

  return (
    <OsContext.Provider value={os}>
      <div
        className={styles.desktop}
        style={wallpaper ? { backgroundImage: `url(${wallpaper})` } : undefined}
        onPointerDownCapture={(event) => {
          if (!(event.target as Element).closest('[role="menu"]')) setContextMenu(null);
        }}
      >
        <div className={styles.workspace} onContextMenu={openContextMenu}>
          <DesktopIcons onOpen={os.open} onOpenAll={openAll} />

          {windows.map((state) => {
            const { title, icon, rect, resizable, Content } = APPS[state.id];
            return (
              <Window
                key={state.id}
                title={title}
                icon={icon}
                rect={rect}
                state={state}
                active={activeId === state.id}
                isMobile={isMobile}
                resizable={resizable}
                onFocus={() => dispatch({ type: "open", id: state.id })}
                onClose={() => os.close(state.id)}
                onMinimize={() => dispatch({ type: "minimize", id: state.id })}
                onToggleMaximize={() => dispatch({ type: "toggleMaximize", id: state.id })}
              >
                <Content />
              </Window>
            );
          })}

          {contextMenu && (
            <div
              role="menu"
              className={styles.contextMenu}
              style={{ left: contextMenu.x, top: contextMenu.y }}
            >
              {contextItem("Changer le fond d'écran...", "display")}
              {contextItem("À propos de Jules 95", "welcome")}
            </div>
          )}
        </div>

        <Taskbar
          windows={windows}
          activeId={activeId}
          onTaskClick={(id) => dispatch({ type: "taskbar", id })}
          onOpen={os.open}
          onShutdown={() => setAskShutdown(true)}
          expanded={expanded}
          onToggleExpanded={isMobile ? undefined : onToggleExpanded}
        />

        {askShutdown && (
          <div className={styles.backdrop}>
            <div className={`${win.raised} ${styles.shutdown}`} role="alertdialog" aria-label="Arrêt de Jules 95">
              <p className={styles.shutdownTitle}>Arrêt de Jules 95</p>
              <p>Voulez-vous vraiment arrêter l'ordinateur ?</p>
              <div>
                <button type="button" className={win.button} onClick={onShutdown} autoFocus>
                  Arrêter
                </button>
                <button type="button" className={win.button} onClick={onRestart}>
                  Redémarrer
                </button>
                <button type="button" className={win.button} onClick={() => setAskShutdown(false)}>
                  Annuler
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </OsContext.Provider>
  );
}
