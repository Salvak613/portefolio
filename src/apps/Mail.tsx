import { useState } from "react";
import { contact } from "../data/profile";
import win from "../os/win95.module.css";
import styles from "./Mail.module.css";

export default function Mail() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [copied, setCopied] = useState(false);

  const query = [
    subject && `subject=${encodeURIComponent(subject)}`,
    body && `body=${encodeURIComponent(body)}`,
  ]
    .filter(Boolean)
    .join("&");
  const mailto = `mailto:${contact.email}${query && `?${query}`}`;

  const copyAddress = async () => {
    await navigator.clipboard.writeText(contact.email);
    setCopied(true);
  };

  return (
    <>
      <div className={win.toolbar}>
        <a className={win.button} href={mailto}>
          Envoyer
        </a>
        <button type="button" className={win.button} onClick={copyAddress}>
          {copied ? "Adresse copiée" : "Copier l'adresse"}
        </button>
      </div>

      <div className={styles.fields}>
        <label htmlFor="mail-to">À :</label>
        <input id="mail-to" className={win.field} value={contact.email} readOnly />
        <label htmlFor="mail-subject">Objet :</label>
        <input
          id="mail-subject"
          className={win.field}
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
        />
      </div>
      <textarea
        className={`${win.field} ${styles.body}`}
        aria-label="Message"
        placeholder={`Bonjour ${contact.firstName},`}
        value={body}
        onChange={(event) => setBody(event.target.value)}
      />

      <div className={styles.links}>
        Me retrouver aussi sur
        <a className={win.button} href={contact.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a className={win.button} href={contact.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
      </div>

      <div className={win.statusBar}>
        <div className={win.statusCell}>
          {contact.firstName} {contact.lastName}
        </div>
        <div className={win.statusCell}>{contact.city}</div>
        <div className={win.statusCell}>{contact.age}</div>
      </div>
    </>
  );
}
