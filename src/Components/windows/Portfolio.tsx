import { Fragment } from "react";
import { projects } from "../../data/projects";
import styles from "./content.module.css";

export default function Portfolio() {
  return projects.map(({ title, url, description, media }) => (
    <article key={title}>
      <h3>{title}</h3>
      {url && (
        <a href={url} target="_blank" rel="noopener noreferrer">
          {url}
        </a>
      )}
      <p>
        {description.map((line, index) => (
          <Fragment key={index}>
            {index > 0 && <br />}
            {line}
          </Fragment>
        ))}
      </p>
      {media.type === "video" ? (
        <video controls preload="metadata" width="250">
          <source src={media.src} type="video/mp4" />
        </video>
      ) : (
        <img src={media.src} alt={`Aperçu : ${title}`} className={styles.preview} loading="lazy" />
      )}
    </article>
  ));
}
