import { useState } from "react";
import { passions } from "../data/profile";
import Glyph from "../os/glyphs.tsx";
import win from "../os/win95.module.css";
import styles from "./CdPlayer.module.css";

const trackNumber = (index: number) => String(index + 1).padStart(2, "0");

export default function CdPlayer() {
  const [index, setIndex] = useState(0);
  const { title, detail, url } = passions[index];
  const move = (step: number) => setIndex((i) => (i + step + passions.length) % passions.length);

  return (
    <div className={styles.player}>
      <div className={styles.top}>
        <div className={`${win.sunken} ${styles.lcd}`}>[{trackNumber(index)}]</div>
        <div className={styles.controls}>
          <button type="button" className={win.button} aria-label="Piste précédente" onClick={() => move(-1)}>
            <Glyph name="previous" />
          </button>
          {url ? (
            <a
              className={win.button}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Écouter sur Spotify"
            >
              <Glyph name="play" />
            </a>
          ) : (
            <button type="button" className={win.button} aria-label="Lecture" disabled>
              <Glyph name="play" />
            </button>
          )}
          <button type="button" className={win.button} aria-label="Piste suivante" onClick={() => move(1)}>
            <Glyph name="next" />
          </button>
        </div>
      </div>

      <p className={`${win.field} ${styles.now}`} aria-live="polite">
        <b>{title}</b>
        {detail}
      </p>

      <ol className={`${win.sunken} ${styles.tracks}`}>
        {passions.map((track, i) => (
          <li key={track.title}>
            <button type="button" aria-current={i === index} onClick={() => setIndex(i)}>
              {trackNumber(i)}. {track.title}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
