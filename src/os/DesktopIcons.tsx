import { APPS, PROGRAMS, type AppId } from "../apps/registry";
import { contact, shortcuts } from "../data/profile";
import Glyph from "./glyphs.tsx";
import styles from "./DesktopIcons.module.css";

interface DesktopIconsProps {
  onOpen: (id: AppId) => void;
  onOpenAll: () => void;
}

export default function DesktopIcons({ onOpen, onOpenAll }: DesktopIconsProps) {
  return (
    <div className={styles.icons}>
    <ul>
      <li>
        <button type="button" className={styles.icon} onClick={onOpenAll}>
          <img src="/img/icons/computer.png" alt="" />
          <span>
            {contact.firstName} {contact.lastName}.exe
          </span>
        </button>
      </li>
      {PROGRAMS.map((id) => (
        <li key={id}>
          <button type="button" className={styles.icon} onClick={() => onOpen(id)}>
            <img src={APPS[id].icon} alt="" />
            <span>{APPS[id].label}</span>
          </button>
        </li>
      ))}
    </ul>
    <ul>
      {shortcuts.map(({ label, icon, url }) => (
        <li key={url}>
          <a className={styles.icon} href={url} target="_blank" rel="noopener noreferrer">
            <img src={icon} alt="" />
            <i className={styles.shortcut}>
              <Glyph name="arrow" />
            </i>
            <span>{label}</span>
          </a>
        </li>
      ))}
    </ul>
    </div>
  );
}
