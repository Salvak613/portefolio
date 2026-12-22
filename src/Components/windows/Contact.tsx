import { contact } from "../../data/profile";

export default function Contact() {
  return (
    <>
      <h3>Contact Information</h3>
      <ul>
        <li>Prénom : {contact.firstName}</li>
        <li>Nom : {contact.lastName}</li>
        <li>Adresse : {contact.city}</li>
        <li>
          Mail : <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </li>
        <li>Âge : {contact.age}</li>
        <li>
          <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={contact.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </li>
      </ul>
    </>
  );
}
