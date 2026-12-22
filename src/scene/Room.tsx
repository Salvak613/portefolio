import styles from "./Room.module.css";

/** La chambre, avec quelques lumières animées posées sur le décor. */
export default function Room() {
  return (
    <div className={styles.room} aria-hidden="true">
      <div className={styles.art}>
        <img src="/img/scene/room.webp" alt="" />
        <i className={styles.neon} />
        <i className={styles.tv} />
        <i className={styles.lamp} />
        <i className={styles.lava} />
      </div>
    </div>
  );
}
