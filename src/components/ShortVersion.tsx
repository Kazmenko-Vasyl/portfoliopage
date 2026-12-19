import "./ShortVersion.css";
import { Reveal } from "./Reveal";

const CARDS = [
  {
    eyebrow: "build your brand",
    delay: 0,
    body: (
      <>
        I start with a question. <span className="short-version__accent">Why do customers choose you?</span>{" "}
        We use that answer to shape how your business looks and sounds online, from
        the first headline to the checkout page.
      </>
    ),
  },
  {
    eyebrow: "solve complex problems",
    delay: 0.08,
    body: "When bookings, payments and customer records live in separate places, your team has to keep them in sync. I connect those systems and build in controls for who can access customer data and how you track SMS consent.",
  },
  {
    eyebrow: "make room to grow",
    delay: 0.16,
    body: "For Löyly USA, I connected availability, payments and confirmations in one booking system. Customers can book on their own, so the team can take more reservations without handling each one by hand.",
  },
];

const STATS = [
  { value: "7", label: "businesses online" },
  { value: "9+", label: "years building" },
  { value: "1", label: "developer, start to finish" },
];

export function ShortVersion() {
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
    </section>
  );
}
