import { useEffect, useState } from "react";
import styles from "./Taskbar.module.css";

export default function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const time = now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
  const date = now.toLocaleDateString("fr-FR");

  return (
    <time className={styles.clock} dateTime={now.toISOString()}>
      {`${time} ${date}`}
    </time>
  );
}
