import { type CSSProperties, useLayoutEffect, useRef } from "react";
import { PROJECTS } from "../data/site";
import "./WorkTunnel.css";

const words = [
  "ONLINE STORES",
  "BOOKINGS",
  "PAYMENTS",
  "CUSTOM SYSTEMS",
  "SMS ALERTS",
  "LOCAL SEARCH",
];
const tiles = [
  ...Array.from({ length: 6 }, (_, i) => `/tunnel-${i + 2}.jpg`),
  ...PROJECTS.slice(3).flatMap((project) => project.shot ?? []),
];
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const depth = (i: number) => 4.5 + 4 * i;
const travel = depth(PROJECTS.length - 1) + 0.1;
const rowCount = Math.ceil(travel) + 1;
const ease = (value: number) => {
  const x = clamp(value);
  return x * x * (3 - 2 * x);
};

// Each preview leaves a matching tile, then returns to that same moving slot.
const slots = PROJECTS.map((_, i) => ({
  row: depth(i) + 0.5,
  column: (i % 2 ? 7 : 3) - Math.round(((depth(i) / travel) * 40) / 30),
}));
const angle = (row: number, column: number) => column * 30 + (row % 2) * 15;
const host = (url: string) =>
  new URL(url).hostname.replace(/^www\./, "").toUpperCase();

const walls = Array.from({ length: rowCount }, (_, r) => (
  <div className="row" key={r}>
    {Array.from({ length: 12 }, (_, i) => {
      const slot = slots.findIndex((s) => s.row === r && s.column === i);
      return (
        <div
          key={i}
          className={slot >= 0 ? "tile slot" : "tile"}
          style={{
            transform: `rotateZ(${angle(r, i)}deg) translateY(var(--R)) translateZ(calc(var(--zs)*${-r - 1})) rotateX(90deg)`,
          }}
        >
          {slot >= 0 ? (
            <img src={PROJECTS[slot].shot} alt="" />
          ) : (i + r * 3) % 6 === 0 ? (
            <div className="w disp">
              {words[(r + Math.floor(i / 6) * 3) % words.length]}
            </div>
          ) : (
            <img
              src={tiles[(i + r * 5) % tiles.length]}
              alt=""
              decoding="async"
            />
          )}
        </div>
      );
    })}
  </div>
));

export function WorkTunnel() {
  const scene = useRef<HTMLElement>(null);
  function jump(i: number) {
    const root = scene.current!;
    const progress = (0.9 * (depth(i) - 1.4)) / travel;
    window.scrollTo({
      top:
        window.scrollY +
        root.getBoundingClientRect().top +
        progress * (root.offsetHeight - root.firstElementChild!.clientHeight),
      behavior: "smooth",
    });
  }
  useLayoutEffect(() => {
    const root = scene.current!;
    const one = (selector: string) =>
      root.querySelector<HTMLElement>(selector)!;
    const many = (selector: string) =>
      Array.from(root.querySelectorAll<HTMLElement>(selector));
    const stage = one(".stage"),
      world = one(".world"),
      backdrop = one(".backdrop"),
      shade = one(".shade"),
      cylinder = one(".cylinder"),
      tunnel = one(".tunnel"),
      hint = one(".hint"),
      title = one(".title"),
      hud = one(".hud"),
      outro = one(".outro");
    const rows = many(".row"),
      features = many(".feat"),
      docks = many(".slot"),
      previews = many(".feat .soft"),
      cards = many(".info"),
      buttons = many(".chip");
    let frame = 0,
      previous = -1,
      mobile = false,
      pitch = 0,
      step = 0,
      radius = 0,
      tileScale = 0,
      perspective = 0;
    function fade(el: HTMLElement, alpha: number) {
      el.style.opacity = String(alpha);
      if (el.inert !== alpha < 0.5) el.inert = alpha < 0.5;
    }
    function draw() {
      frame = 0;
      const p = clamp(
        -root.getBoundingClientRect().top /
          (root.offsetHeight - stage.clientHeight),
      );
      if (p === previous) return;
      previous = p;
      const t = clamp(p / 0.9);
      const end = clamp((p - 0.9) / 0.07);
      const camera = t * travel;
      hint.style.opacity = String(1 - clamp(t / 0.05));
      // Move the camera with transforms only. Changing top here relayouts the scene.
      const offset = -pitch * clamp(t / 0.1);
      world.style.transform = `translate3d(0, ${offset}px, ${camera * step}px)`;
      cylinder.style.transform = `rotateZ(${t * 40}deg)`;
      tunnel.style.opacity = String(1 - end);
      const leave = clamp(t / 0.09);
      title.style.opacity = String(1 - leave);
      title.style.transform = `scale(${1 + leave * leave * 3})`;
      fade(hud, clamp((t - 0.05) / 0.05) * (1 - end));
      fade(outro, end);
      // A single shaded plane behind the previews replaces per-frame repaints
      // of every wall tile. The back plate masks rows beyond the mobile horizon.
      const horizon = mobile
        ? Math.min(rowCount + 0.4, camera + 9)
        : rowCount + 0.4;
      backdrop.style.transform = `translateZ(${-horizon * step}px)`;
      shade.style.transform = `translateZ(${-(camera + 3) * step}px)`;
      rows.forEach((row, i) => {
        const behind =
          (camera - i - 1) * step > perspective * (mobile ? 0.58 : 0.85);
        const visibility = behind || i + 0.5 > horizon ? "hidden" : "";
        if (row.style.visibility !== visibility)
          row.style.visibility = visibility;
      });
      features.forEach((feature, i) => {
        const distance = depth(i) - camera;
        const lift =
          ease((4 - distance) / 1.65) * ease((distance - 0.05) / 1.05);
        const docked = 1 - lift;
        const alpha = ease((lift - 0.6) / 0.4);
        feature.style.visibility = lift ? "visible" : "hidden";
        docks[i].style.setProperty("--lift", String(Math.min(1, lift * 5)));
        if (lift) {
          const { row, column } = slots[i];
          const theta = ((angle(row, column) + t * 40) * Math.PI) / 180;
          const x = -Math.sin(theta) * radius * docked;
          const y = Math.cos(theta) * radius * docked;
          // Counter the forward camera motion during the hold so the card stays level and still.
          const z = -step * ((row + 1) * docked + (camera + 1.4) * lift);
          const scale = tileScale * docked + lift;
          feature.style.transform = `translate3d(${x}px, ${y}px, ${z}px) scale(${scale})`;
          feature.style.opacity = String(ease(lift / 0.24));
          previews[i].style.opacity = String(docked);
        }
        fade(cards[i], alpha);
        cards[i].style.transform = `translateY(${(1 - alpha) * 24}px)`;
        buttons[i].classList.toggle("on", alpha > 0.3);
        buttons[i].setAttribute("aria-pressed", String(alpha > 0.3));
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    // Accumulate repeats so holding Down doesn't restart a smooth scroll on every key.
    let keyFrame = 0;
    let destination = 0;
    let lastTick = 0;
    function stopKeys() {
      cancelAnimationFrame(keyFrame);
      keyFrame = 0;
    }
    function advance(now: number) {
      const elapsed = Math.max(0, now - lastTick);
      lastTick = now;
      const remaining = destination - window.scrollY;
      const step = Math.max(1, remaining * (1 - Math.exp(-elapsed / 45)));
      window.scrollTo({
        top: Math.min(destination, window.scrollY + step),
        behavior: "instant",
      });
      keyFrame = remaining > step ? requestAnimationFrame(advance) : 0;
    }
    function onKey(event: KeyboardEvent) {
      if (
        event.key !== "ArrowDown" ||
        event.defaultPrevented ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        document.body.style.overflow === "hidden" ||
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            event.target.closest(
              "input, textarea, select, [role='slider'], [role='listbox'], dialog",
            )))
      ) {
        stopKeys();
        return;
      }
      const bounds = root.getBoundingClientRect();
      const available = bounds.bottom - stage.clientHeight;
      if (bounds.top > 0.5 || available < 1) return;
      event.preventDefault();
      // 1.5 times the usual 40 CSS pixels, limited to the pinned section.
      const start = keyFrame ? destination : window.scrollY;
      destination = Math.min(window.scrollY + available, start + 60);
      if (!keyFrame) {
        lastTick = performance.now();
        keyFrame = requestAnimationFrame(advance);
      }
    }
    function resize() {
      const style = getComputedStyle(world);
      mobile = window.matchMedia("(max-width: 760px)").matches;
      pitch = mobile ? stage.clientHeight * 0.11 : 0;
      step = parseFloat(style.getPropertyValue("--zs"));
      radius = parseFloat(style.getPropertyValue("--R"));
      tileScale = docks[0].offsetWidth / features[0].offsetWidth;
      perspective = parseFloat(getComputedStyle(tunnel).perspective);
      previous = -1;
      schedule();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    observer.observe(root);
    resize();
    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", stopKeys, { passive: true });
    window.addEventListener("pointerdown", stopKeys);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      stopKeys();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", stopKeys);
      window.removeEventListener("pointerdown", stopKeys);
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, []);
  return (
    <section
      id="work"
      className="work-tunnel"
      ref={scene}
      style={{ "--projects": PROJECTS.length } as CSSProperties}
      aria-label="Selected work"
    >
      <div className="stage">
        <div className="tunnel" aria-hidden="true">
          <div className="world">
            <div className="backdrop" />
            <div className="shade" />
            <div className="cylinder">{walls}</div>
            {PROJECTS.map((p) => (
              <div className="feat" key={p.url}>
                <div className="preview">
                  <img src={p.shot} alt="" />
                  <img className="soft" src={p.shot} alt="" />
                </div>
                <div className="cap mono">
                  <span>
                    {p.index} · {p.title}
                  </span>
                  <span>{host(p.url)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="title">
          <span className="tag mono">02 / CLIENT PROJECTS</span>
          <h2 className="big disp">
            SELECTED
            <br />
            WORK
          </h2>
        </div>
        <div className="hud">
          <div className="head mono">
            <span className="sq" />
            02 / SELECTED WORK
          </div>
          <div className="index">
            {PROJECTS.map((p, i) => (
              <button
                key={p.url}
                className="chip"
                type="button"
                onClick={() => jump(i)}
              >
                <span>{p.index}</span>
                {p.shortTitle ?? p.title}
              </button>
            ))}
          </div>
        </div>
        {PROJECTS.map((p) => (
          <article key={p.url} className="info">
            <small className="mono">PROJECT {p.index}</small>
            <h3 className="disp">{p.title}</h3>
            <p>{p.description}</p>
            <div className="tags mono">
              {p.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <a
              className="btn mono"
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              VISIT {host(p.url)} ↗
            </a>
          </article>
        ))}
        <div className="outro">
          <div className="big disp">
            Have a project?
            <br />
            <mark>Let’s talk.</mark>
          </div>
          <a className="btn mono" href="#contact">
            GET IN TOUCH
          </a>
        </div>
        <div className="hint">
          <span className="tag mono">SCROLL TO ENTER THE WORK ↓</span>
        </div>
      </div>
    </section>
  );
}
