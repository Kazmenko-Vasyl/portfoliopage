import "./Hero.css";
import { useEffect, useState } from "react";
import { HERO_BACKDROP, NAME, ROLE, SCROLL_HEADLINE, TAGLINE } from "../../data/site";
import { useCodeRainReveal } from "../../hooks/useCodeRainReveal";
import { useHeroProgress } from "../../hooks/useHeroProgress";
import { Reveal } from "../Reveal";
import { CAPABILITIES } from "./capabilities";
import { CapabilityPanel } from "./CapabilityPanel";
import { HeroName } from "./HeroName";
import { HeroStatement } from "./HeroStatement";
import { NeonMist } from "./NeonMist";

export function Hero() {
  const { trackRef, heroRef, written } = useHeroProgress(SCROLL_HEADLINE.length);
  const { canvasRef, ringRef } = useCodeRainReveal(heroRef);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId]);

  const open = CAPABILITIES.find((c) => c.id === openId) ?? null;

  return (
    <div className="hero-track" ref={trackRef}>
      <section className="hero" ref={heroRef}>
        {/* Decorative, but it is the largest thing painted above the fold, so it
            is what Largest Contentful Paint waits for. Flagged high so it is
            fetched alongside the CSS rather than queued behind it. */}
        <img
          className="hero__backdrop"
          src={HERO_BACKDROP}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero__scrim" />

        <canvas ref={canvasRef} className="hero__rain" aria-hidden="true" />

        <div className="hero__veil" />

        {open && <CapabilityPanel capability={open} onClose={() => setOpenId(null)} />}

        <HeroStatement text={SCROLL_HEADLINE} written={written} />

        <div ref={ringRef} className="hero__ring">
          <span className="hero__ring-label">under the hood</span>
        </div>

        <div className="hero__content">
          <Reveal className="hero__kicker-wrap">
            <p className="hero__kicker">{ROLE}</p>
          </Reveal>

          <div className="hero__chips">
            {/* Without this nobody knows the chips do anything — they read as
                decoration. Two words, swapped by whether there is a pointer. */}
            <p className="hero__chips-hint">
              <span className="hero__chips-hint--pointer">click</span>
              <span className="hero__chips-hint--touch">tap</span> to open
            </p>

            {CAPABILITIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className="hero__chip"
                style={{
                  animationName: `om-float-${c.float.name}`,
                  animationDuration: c.float.duration,
                  animationDelay: c.float.delay,
                }}
                onClick={() => setOpenId(c.id)}
                aria-haspopup="dialog"
              >
                <span className={"hero__chip-face" + (c.filled ? " hero__chip-face--filled" : "")}>
                  <span className="hero__chip-index">{c.index}</span>
                  <span className="hero__chip-label">{c.label}</span>
                  <span className="hero__chip-arrow">→</span>
                </span>
              </button>
            ))}
          </div>

          <div className="hero__bottom">
            <Reveal className="hero__name-block">
              <HeroName text={NAME} />
              <p className="hero__tagline">{TAGLINE}</p>
            </Reveal>

            <Reveal delay={0.12} className="hero__aside-wrap">
              <div className="hero__aside">
                <p className="hero__desc">
                  I build websites and custom systems that let customers book online,
                  pay and get SMS reminders. I work with you to plan for your industry’s
                  compliance requirements from day one.
                </p>
                <div className="hero__ctas">
                  <a href="#work" className="hero__cta hero__cta--primary">
                    see the work
                  </a>
                  <a href="#contact" className="hero__cta hero__cta--ghost">
                    get in touch
                  </a>
                </div>
                <p className="hero__hint">move your cursor to look inside</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
      <NeonMist />
    </div>
  );
}
