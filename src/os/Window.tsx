import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import Glyph from "./glyphs.tsx";
import styles from "./Window.module.css";
import type { OpenWindow } from "./windowManager";

export interface WindowRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface WindowProps {
  title: string;
  icon: string;
  rect: WindowRect;
  state: OpenWindow;
  active: boolean;
  /** Sur mobile, toutes les fenêtres sont en plein écran. */
  isMobile: boolean;
  resizable: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onToggleMaximize: () => void;
  children: ReactNode;
}

/** Morceau de la barre de titre qui doit toujours rester attrapable. */
const GRAB_MARGIN = 60;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export default function Window({
  title,
  icon,
  rect,
  state,
  active,
  isMobile,
  resizable,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  children,
}: WindowProps) {
  const [position, setPosition] = useState({ x: rect.x, y: rect.y });
  const windowRef = useRef<HTMLElement>(null);
  const drag = useRef<((event: PointerEvent) => void) | null>(null);
  const fullScreen = isMobile || state.maximized;

  const startDrag = (event: PointerEvent<HTMLElement>) => {
    const element = windowRef.current;
    const onButton = (event.target as Element).closest("button");
    if (!element || fullScreen || event.button !== 0 || onButton) return;

    const workspace = element.offsetParent as HTMLElement;
    // L'écran est agrandi (zoom) : on convertit les pixels réels en pixels "Windows".
    const scale = element.getBoundingClientRect().width / element.offsetWidth;
    const start = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: element.offsetLeft,
      y: element.offsetTop,
    };
    const maxY = workspace.clientHeight - event.currentTarget.offsetHeight;

    drag.current = ({ clientX, clientY }) =>
      setPosition({
        x: clamp(
          start.x + (clientX - start.pointerX) / scale,
          GRAB_MARGIN - element.offsetWidth,
          workspace.clientWidth - GRAB_MARGIN,
        ),
        y: clamp(start.y + (clientY - start.pointerY) / scale, 0, maxY),
      });
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  };

  const stopDrag = () => {
    drag.current = null;
  };

  return (
    <section
      ref={windowRef}
      className={`${styles.window} ${fullScreen ? styles.fullScreen : ""}`}
      style={
        fullScreen
          ? { zIndex: state.z }
          : {
              zIndex: state.z,
              width: rect.width,
              height: rect.height,
              // Ne dépasse pas de l'écran quand celui-ci est plus petit que prévu.
              left: `max(0px, min(${position.x}px, 100% - ${GRAB_MARGIN}px))`,
              top: position.y,
            }
      }
      hidden={state.minimized}
      role="dialog"
      aria-label={title}
      onPointerDownCapture={onFocus}
    >
      <header
        className={`${styles.titleBar} ${active ? "" : styles.inactive}`}
        onPointerDown={startDrag}
        onPointerMove={(event) => drag.current?.(event)}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
        onDoubleClick={resizable && !isMobile ? onToggleMaximize : undefined}
      >
        <img src={icon} alt="" />
        <span className={styles.title}>{title}</span>
        <button type="button" className={styles.control} aria-label={`Réduire ${title}`} onClick={onMinimize}>
          <Glyph name="minimize" />
        </button>
        {resizable && !isMobile && (
          <button
            type="button"
            className={styles.control}
            aria-label={`${state.maximized ? "Restaurer" : "Agrandir"} ${title}`}
            onClick={onToggleMaximize}
          >
            <Glyph name={state.maximized ? "restore" : "maximize"} />
          </button>
        )}
        <button
          type="button"
          className={`${styles.control} ${styles.close}`}
          aria-label={`Fermer ${title}`}
          onClick={onClose}
        >
          <Glyph name="close" />
        </button>
      </header>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
