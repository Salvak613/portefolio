import { useState, type SubmitEvent } from "react";
import { contact } from "../data/profile";
import { play } from "../sound";
import win from "../os/win95.module.css";
import styles from "./Mail.module.css";

type Status = "idle" | "sending" | "sent" | "error";

/**
 * Le message part vraiment, par Netlify Forms. Les noms des champs doivent rester
 * les mêmes que ceux du formulaire caché de index.html.
 */
export default function Mail() {
  const [sender, setSender] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  // Secours si l'envoi échoue : la messagerie du visiteur, avec son texte déjà rempli.
  const query = [
    subject && `subject=${encodeURIComponent(subject)}`,
    body && `body=${encodeURIComponent(body)}`,
  ]
    .filter(Boolean)
    .join("&");
  const mailto = `mailto:${contact.email}${query && `?${query}`}`;

  const send = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = [...new FormData(event.currentTarget)].map(([name, value]) => [name, String(value)]);
    setStatus("sending");

    let sent = false;
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(fields).toString(),
        signal: AbortSignal.timeout(15000),
      });
      sent = response.ok;
    } catch {
      // Hors ligne ou délai dépassé : traité comme un échec.
    }

    if (sent) {
      setSender("");
      setSubject("");
      setBody("");
    }
    setStatus(sent ? "sent" : "error");
    play("ding");
  };

  const copyAddress = async () => {
    await navigator.clipboard.writeText(contact.email);
    setCopied(true);
  };

  return (
    <form name="contact" className={styles.form} onSubmit={send}>
      <input type="hidden" name="form-name" value="contact" />
      {/* Piège à robots : un visiteur ne voit pas ce champ, donc ne le remplit pas. */}
      <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" hidden />

      <div className={win.toolbar}>
        <button type="submit" className={win.button} disabled={status === "sending"}>
          {status === "sending" ? "Envoi..." : "Envoyer"}
        </button>
        <button type="button" className={win.button} onClick={copyAddress}>
          {copied ? "Adresse copiée" : "Copier l'adresse"}
        </button>
      </div>

      <div className={styles.fields}>
        <label htmlFor="mail-to">À :</label>
        <input id="mail-to" className={win.field} value={contact.email} readOnly />
        <label htmlFor="mail-from">De :</label>
        <input
          id="mail-from"
          className={win.field}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="votre@email.fr"
          value={sender}
          onChange={(event) => setSender(event.target.value)}
        />
        <label htmlFor="mail-subject">Objet :</label>
        <input
          id="mail-subject"
          className={win.field}
          name="objet"
          value={subject}
          onChange={(event) => setSubject(event.target.value)}
        />
      </div>
      <textarea
        className={`${win.field} ${styles.body}`}
        name="message"
        required
        aria-label="Message"
        placeholder={`Bonjour ${contact.firstName},`}
        value={body}
        onChange={(event) => setBody(event.target.value)}
      />
      <p className={styles.note}>Votre message est transmis par Netlify, l'hébergeur du site.</p>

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

      {(status === "sent" || status === "error") && (
        <div className={styles.overlay}>
          <div
            className={`${win.raised} ${styles.dialog}`}
            role="alertdialog"
            aria-labelledby="mail-dialog-title"
            aria-describedby="mail-dialog-text"
          >
            <div id="mail-dialog-title" className={styles.dialogTitle}>
              {status === "sent" ? "Message envoyé" : "Envoi impossible"}
            </div>
            <p id="mail-dialog-text">
              {status === "sent"
                ? "Merci ! Je vous réponds dès que possible."
                : "Le message n'est pas parti. Réessayez, ou écrivez-moi depuis votre messagerie."}
            </p>
            <div className={styles.dialogButtons}>
              {status === "error" && (
                <a className={win.button} href={mailto}>
                  Ma messagerie
                </a>
              )}
              <button type="button" autoFocus className={win.button} onClick={() => setStatus("idle")}>
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
