import { useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { useViewport } from "../hooks/useViewport";
import styles from "./Window.module.css";

export interface WindowRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface WindowProps {
  title: string;
  rect: WindowRect;
  mobileHeight: string;
  zIndex: number;
  onFocus: () => void;
  onClose: () => void;
  children: ReactNode;
}

/** Morceau de la barre de titre qui doit toujours rester attrapable. */
const GRAB_MARGIN = 40;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

export default function Window({
  title,
  rect,
  mobileHeight,
  zIndex,
  onFocus,
  onClose,
  children,
}: WindowProps) {
  const [position, setPosition] = useState({ x: rect.x, y: rect.y });
  const windowRef = useRef<HTMLDivElement>(null);
  const drag = useRef<((event: PointerEvent) => void) | null>(null);
  const { isMobile } = useViewport();

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    const element = windowRef.current;
    const onButton = (event.target as Element).closest("button");
    if (!element || isMobile || event.button !== 0 || onButton) return;

    const workspace = element.offsetParent as HTMLElement;
    // La scène peut être réduite : on convertit les pixels écran en pixels "Windows".
    const scale = element.getBoundingClientRect().width / element.offsetWidth;
    const start = { pointerX: event.clientX, pointerY: event.clientY, ...position };
    // La barre de titre doit rester entièrement au-dessus de la barre des tâches.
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

  const style = {
    "--x": `${position.x}px`,
    "--y": `${position.y}px`,
    "--width": `${rect.width}px`,
    "--height": `${rect.height}px`,
    "--mobile-height": mobileHeight,
    zIndex,
  } as CSSProperties;

  return (
    <div
      ref={windowRef}
      className={styles.window}
      style={style}
      role="dialog"
      aria-label={title}
      onPointerDownCapture={onFocus}
    >
      <div
        className={styles.titleBar}
        onPointerDown={startDrag}
        onPointerMove={(event) => drag.current?.(event)}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
      >
        {title}
        <button
          type="button"
          className={styles.closeButton}
          aria-label={`Fermer ${title}`}
          onClick={onClose}
        >
          X
        </button>
      </div>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
