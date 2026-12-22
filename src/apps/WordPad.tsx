import win from "../os/win95.module.css";
import CvDocument from "./CvDocument.tsx";
import styles from "./WordPad.module.css";

export default function WordPad() {
  return (
    <>
      <div className={win.toolbar}>
        <button type="button" className={win.button} onClick={() => window.print()}>
          Imprimer / PDF
        </button>
        <span className={styles.font}>Arial · 10</span>
      </div>
      <div className={styles.ruler} aria-hidden="true" />
      <div className={`${win.sunken} ${styles.desk}`}>
        <div className={styles.page}>
          <CvDocument />
        </div>
      </div>
      <div className={win.statusBar}>
        <div className={win.statusCell}>Pour une version PDF : Imprimer / PDF</div>
      </div>
    </>
  );
}
