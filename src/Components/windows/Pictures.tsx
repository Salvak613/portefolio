import { photos } from "../../data/profile";
import styles from "./content.module.css";

export default function Pictures() {
  return (
    <>
      <h3>Gallery</h3>
      {photos.map(({ src, alt }) => (
        <img key={src} src={src} alt={alt} className={styles.photo} />
      ))}
    </>
  );
}
