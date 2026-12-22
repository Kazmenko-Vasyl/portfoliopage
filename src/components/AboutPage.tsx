import "./AboutPage.css";
import { BUSINESS, CONTACT, FACTS, GOOGLE_REVIEWS, PORTRAIT } from "../data/site";

export function AboutPage() {
  return (
    <section id="about" className="about-page">
      <img
        className="about-page__photo"
        src={PORTRAIT}
        alt="Vasyl Kazmenko"
        width={1122}
        height={1402}
        loading="lazy"
        decoding="async"
      />

      <div className="about-page__panel">
        <p className="about-page__kicker">the person behind it</p>
        <h2 className="about-page__title">A developer, not an agency.</h2>

        <dl className="about-page__facts">
          {FACTS.map((fact) => (
            <div key={fact.label} className="about-page__fact">
              <dt className="about-page__fact-label">{fact.label}</dt>
              <dd className="about-page__fact-value">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <a
          className="about-page__profile"
          href={CONTACT.google}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Read reviews for ${BUSINESS}, rated ${GOOGLE_REVIEWS.rating.toFixed(1)} out of 5 across ${GOOGLE_REVIEWS.count} reviews`}
        >
          <strong>{GOOGLE_REVIEWS.rating.toFixed(1)}</strong>
          <span>
            <span className="about-page__stars" aria-hidden="true">
              {"★".repeat(Math.round(GOOGLE_REVIEWS.rating))}
            </span>
            {GOOGLE_REVIEWS.count} Google reviews
          </span>
          <span className="about-page__profile-link">
            Read reviews <span aria-hidden="true">↗</span>
          </span>
        </a>
      </div>
    </section>
  );
}
