import "./Contact.css";
import { AREA, BUSINESS, CONTACT, NAME, PHONE, PHONE_HREF, SMS_HREF } from "../data/site";

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <p className="contact__eyebrow">05 / contact</p>
      <div className="contact__invite">
        <h2 id="contact-title" className="contact__title">
          What’s been
          <br />
          living in your
          <br />
          head?
        </h2>
        <div className="contact__reply">
          <p>Let’s build it.</p>
          <span>
            Send me a sketch, a voice note, or a few words about the idea. You’ll hear back from me,
            Vasyl.
          </span>
          <a href={SMS_HREF} className="contact__text">
            Text me your idea <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className="contact__links">
        <a href={PHONE_HREF}>Call {PHONE}</a>
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <a href={CONTACT.linkedin} target="_blank" rel="noreferrer">
          LinkedIn ↗
        </a>
        <a href={CONTACT.github} target="_blank" rel="noreferrer">
          GitHub ↗
        </a>
      </div>
      <div className="contact__footer">
        <a href={CONTACT.google} target="_blank" rel="noopener noreferrer">
          {BUSINESS} · {AREA} · View on Google ↗
        </a>
        <span>
          {NAME} · {new Date().getFullYear()}
        </span>
      </div>
    </section>
  );
}
