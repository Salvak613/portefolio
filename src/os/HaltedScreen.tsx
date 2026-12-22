import styles from "./HaltedScreen.module.css";

export default function HaltedScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <button type="button" className={styles.halted} onClick={onRestart}>
      <span>
        Vous pouvez maintenant éteindre
        <br />
        votre ordinateur en toute sécurité.
      </span>
      <small>Cliquez pour le redémarrer</small>
    </button>
  );
}
