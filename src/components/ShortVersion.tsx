import "./ShortVersion.css";
import { PROJECTS } from "../data/site";
import { Reveal } from "./Reveal";

const CARDS = [
  {
    eyebrow: "build your brand",
    delay: 0,
    body: (
      <>
        <span className="short-version__accent">Why do customers choose you?</span> We use that
        answer to shape how your business looks and sounds online, from the first headline to the
        checkout page.
      </>
    ),
  },
  {
    eyebrow: "design the experience",
    delay: 0.08,
    body: "What should someone be able to do on your site at 10 p.m., long after you’ve closed? I build the parts that make it possible, from taking a deposit to sending a booking confirmation.",
  },
];

const STATS = [
  { value: "7", label: "businesses online" },
  { value: "9+", label: "years building" },
  { value: "1", label: "developer, start to finish" },
];

export function ShortVersion() {
  const loyly = PROJECTS.find((project) => project.title === "Löyly USA");
  return (
    <section className="short-version">
      <div className="short-version__intro">
        <p className="short-version__eyebrow">01 / the short version</p>
        <h2 className="short-version__title">From your first customer to your next thousand.</h2>
      </div>

      <div className="short-version__cards">
        {CARDS.map((card) => (
          <Reveal key={card.eyebrow} delay={card.delay} className="short-version__card">
            <p className="short-version__card-eyebrow">{card.eyebrow}</p>
            <p className="short-version__card-body">{card.body}</p>
          </Reveal>
        ))}

        <div className="short-version__stats">
          {STATS.map((stat) => (
            <div key={stat.label} className="short-version__stat">
              <p className="short-version__stat-value">{stat.value}</p>
              <p className="short-version__stat-label">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      {loyly && (
        <article id="loyly" className="booking-story" aria-labelledby="booking-title">
          <div className="booking-story__image">
            <img
              src={loyly.shot}
              alt="Löyly USA’s mobile sauna rental homepage"
              loading="lazy"
              width="1600"
              height="1000"
            />
          </div>
          <div className="booking-story__body">
            <p className="booking-story__label">Case study / {loyly.title}</p>
            <h3 id="booking-title">Can I book a sauna for Saturday?</h3>
            <p>
              A date request leaves the customer waiting for a reply. For Löyly USA, I connected the
              rental calendar to checkout so customers can see open dates, pay by card and get an
              automatic confirmation.
            </p>
            <p>
              The owners see reservations in one dashboard. A customer can book after hours
              without waiting for someone to pick up the phone.
            </p>
            <a href={loyly.url} target="_blank" rel="noopener noreferrer">
              Visit {loyly.title} ↗
            </a>
          </div>
        </article>
      )}
    </section>
  );
}
