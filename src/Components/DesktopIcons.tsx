import { contact, shortcuts } from "../data/profile";
import styles from "./DesktopIcons.module.css";

export default function DesktopIcons({ onOpenAll }: { onOpenAll: () => void }) {
  return (
    <ul className={styles.icons}>
      <li>
        <button type="button" className={styles.icon} onClick={onOpenAll}>
          <img src="/img/icons/computer.png" alt="" />
          <span>
            {contact.firstName}
            <br />
            {contact.lastName}.exe
          </span>
        </button>
      </li>
      {shortcuts.map(({ label, icon, url }) => (
        <li key={url}>
          <a className={styles.icon} href={url} target="_blank" rel="noopener noreferrer">
            <img src={icon} alt="" />
            <span>{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
