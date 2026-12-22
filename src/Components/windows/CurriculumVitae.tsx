import { education, experiences, profile, skills } from "../../data/cv";

export default function CurriculumVitae() {
  return (
    <>
      <h2>Mon Curriculum Vitae</h2>
      <p>Voici un résumé de mon parcours professionnel et académique.</p>
      <hr />
      <section>
        <h3>Profil</h3>
        <p>
          {profile.before}
          <strong>{profile.highlight}</strong>
          {profile.after}
        </p>
      </section>
      <hr />
      <section>
        <h3>Formation</h3>
        {education.map(({ title, school, period, details }) => (
          <div key={title}>
            <strong>{title}</strong> — {school} <em>| {period}</em>
            <ul>
              {details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <hr />
      <section>
        <h3>Compétences</h3>
        <ul>
          {skills.map(({ label, value }) => (
            <li key={value}>
              {label && <strong>{label} : </strong>}
              {value}
            </li>
          ))}
        </ul>
      </section>
      <hr />
      <section>
        <h3>Expériences professionnelles</h3>
        {experiences.map(({ role, company, period, tasks }) => (
          <div key={role} style={{ marginBottom: "1em" }}>
            <strong>{role}</strong>, {company} <em>| {period}</em>
            <ul>
              {tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
