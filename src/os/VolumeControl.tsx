import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { getVolume, isMuted, play, setMuted, setVolume, subscribeSound } from "../sound";
import Glyph from "./glyphs.tsx";
import styles from "./VolumeControl.module.css";

/** Le haut-parleur de la barre des tâches : un curseur et une case « Muet ». */
export default function VolumeControl() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const muted = useSyncExternalStore(subscribeSound, isMuted);
  const volume = useSyncExternalStore(subscribeSound, getVolume);

  // Comme le menu Démarrer : clic ailleurs ou Échap referme.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={ref} className={styles.control}>
      <button
        type="button"
        aria-label="Régler le volume"
        title="Volume"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <Glyph name={muted || volume === 0 ? "muted" : "speaker"} />
      </button>
      {open && (
        <div className={styles.popup}>
          <span>Volume</span>
          <input
            type="range"
            className={styles.slider}
            aria-label="Volume"
            aria-orientation="vertical"
            min={0}
            max={100}
            step={5}
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            // Un "ding" au relâchement fait entendre le niveau choisi.
            onPointerUp={() => play("ding")}
            onKeyUp={(event) => {
              if (/^(Arrow|Page|Home|End)/.test(event.key)) play("ding");
            }}
          />
          <label>
            <input
              type="checkbox"
              checked={muted}
              onChange={(event) => {
                setMuted(event.target.checked);
                play("ding");
              }}
            />
            Muet
          </label>
        </div>
      )}
    </div>
  );
}
