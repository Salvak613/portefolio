import { passions } from "../../data/profile";

export default function Passions() {
  return (
    <>
      <h3>Passions</h3>
      <ul>
        <li>
          <a href={passions.musicUrl} target="_blank" rel="noopener noreferrer">
            Ma musique
          </a>
        </li>
        {passions.others.map((passion) => (
          <li key={passion}>{passion}</li>
        ))}
      </ul>
    </>
  );
}
