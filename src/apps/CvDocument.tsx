import { education, experiences, profile, skills } from "../data/cv";
import { contact } from "../data/profile";
import styles from "./CvDocument.module.css";

/** Le CV, affiché dans WordPad et utilisé tel quel à l'impression. */
export default function CvDocument() {
  return (
    <article className={styles.document}>
      <header>
        <h1>
          {contact.firstName} {contact.lastName}
        </h1>
        <p className={styles.job}>{contact.job}</p>
        <p>
          {contact.city} · <a href={`mailto:${contact.email}`}>{contact.email}</a> ·{" "}
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>{" "}
          ·{" "}
          <a href={contact.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </header>

      <h2>Profil</h2>
      <p>
        {profile.before}
        <strong>{profile.highlight}</strong>
        {profile.after}
      </p>

      <h2>Formation</h2>
      {education.map(({ title, school, period, details }) => (
        <section key={title}>
          <h3>
            {title} — {school}
          </h3>
          <p className={styles.period}>{period}</p>
          <ul>
            {details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </section>
      ))}

      <h2>Compétences</h2>
      <ul>
        {skills.map(({ label, value }) => (
          <li key={value}>
            {label && <strong>{label} : </strong>}
            {value}
          </li>
        ))}
      </ul>

      <h2>Expériences professionnelles</h2>
      {experiences.map(({ role, company, period, tasks }) => (
        <section key={role}>
          <h3>
            {role}, {company}
          </h3>
          <p className={styles.period}>{period}</p>
          <ul>
            {tasks.map((task) => (
              <li key={task}>{task}</li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}
