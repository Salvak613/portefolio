import { Fragment, useState } from "react";
import { projects, type Project } from "../data/projects";
import win from "../os/win95.module.css";
import styles from "./Projects.module.css";

const thumbnail = ({ media }: Project) => (media.type === "video" ? media.poster : media.src);

function Details({ project }: { project: Project }) {
  const { title, stage, year, url, briefLabel = "Consigne", brief, duration, team, tech, description, highlights, note, media } = project;
  const facts = [
    [briefLabel, brief],
    ["Durée", duration],
    ["Équipe", team],
    ["Technos", tech.join(", ")],
  ];
  return (
    <article className={styles.details}>
      <header>
        <div>
          <h2>{title}</h2>
          <span>
            {stage} · {year}
          </span>
        </div>
        {url && (
          <a className={win.button} href={url} target="_blank" rel="noopener noreferrer">
            Visiter le site
          </a>
        )}
      </header>
      {media.type === "video" ? (
        <video controls preload="metadata" poster={media.poster}>
          <source src={media.src} type="video/mp4" />
        </video>
      ) : (
        <img src={media.src} alt={`Aperçu : ${title}`} />
      )}
      <dl className={styles.facts}>
        {facts.map(([label, value]) => (
          <Fragment key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </Fragment>
        ))}
      </dl>
      {description.map((line) => (
        <p key={line}>{line}</p>
      ))}
      {highlights && (
        <>
          <h3>Ce que j'ai construit</h3>
          <ul>
            {highlights.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </>
      )}
      {note && <p className={styles.note}>{note}</p>}
    </article>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <div className={win.toolbar}>
        <button
          type="button"
          className={win.button}
          disabled={!selected}
          onClick={() => setSelected(null)}
        >
          Retour
        </button>
        <div className={`${win.field} ${styles.address}`}>
          C:\Mes projets{selected && `\\${selected.name}`}
        </div>
      </div>

      <div key={selected?.name} className={`${win.sunken} ${styles.view}`}>
        {selected ? (
          <Details project={selected} />
        ) : (
          <ul className={styles.grid}>
            {projects.map((project) => (
              <li key={project.name}>
                <button type="button" onClick={() => setSelected(project)}>
                  <img src={thumbnail(project)} alt="" />
                  <span>{project.name}</span>
                  <small>
                    {project.stage}
                    <br />
                    <b>{project.year}</b>
                  </small>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={win.statusBar}>
        <div className={win.statusCell}>
          {selected ? (selected.url ?? selected.title) : `${projects.length} objet(s)`}
        </div>
      </div>
    </>
  );
}
