"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { clientProjects, type ClientProject } from "./clientProjects";

type Accent = CSSProperties & { ["--pc"]?: string };
const accent = (p: ClientProject) => ({ ["--pc"]: p.color }) as Accent;
const shortRole = (p: ClientProject) => p.role.split(":")[0];
const builtWith = (p: ClientProject) => p.tags.slice(0, 4).join(", ");
const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Counts the leading number of a figure up from zero ("400+", "~24.5K", "150 m") */
function CountUp({ value }: { value: string }) {
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const m = value.match(/^(~?)(\d+(?:\.\d+)?)(.*)$/);
    if (!m || reducedMotion()) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num);
    const decimals = num.includes(".") ? 1 : 0;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const k = Math.min(1, (now - start) / 900);
      const eased = 1 - Math.pow(1 - k, 3);
      setShown(`${pre}${(target * eased).toFixed(decimals)}${post}`);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{shown}</>;
}

/* Tilts the preview screen a few degrees toward the pointer */
const tilt = (e: PointerEvent<HTMLDivElement>) => {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
  el.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 7}deg`);
};
const untilt = (e: PointerEvent<HTMLDivElement>) => {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
};

/* ─── SCOPE OF WORK — client index + case study ─── */
export default function ClientWorkSection() {
  const [active, setActive] = useState(0);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const gliderRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const entriesRef = useRef<HTMLUListElement>(null);

  // Slide the coloured box to the active company
  useEffect(() => {
    const wrap = wrapRef.current;
    const g = gliderRef.current;
    if (!wrap || !g) return;
    const place = () => {
      const el = itemRefs.current[active];
      if (!el) return;
      g.style.transform = `translateY(${el.offsetTop}px)`;
      g.style.height = `${el.offsetHeight}px`;
      if (!wrap.classList.contains("has-glider")) {
        wrap.classList.add("has-glider");
        requestAnimationFrame(() => g.classList.add("is-ready"));
      }
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [active]);

  // Mobile: cards rise in as they scroll into view
  useEffect(() => {
    const ul = entriesRef.current;
    if (!ul || !("IntersectionObserver" in window) || reducedMotion()) return;
    ul.classList.add("will-reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      });
    }, { threshold: 0.12 });
    ul.querySelectorAll(".cw-entry").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const open = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setActive(i);
    setOpenIdx(i);
  };
  const close = () => {
    setOpenIdx(null);
    lastFocus.current?.focus();
  };

  useEffect(() => {
    if (openIdx === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenIdx(null);
      lastFocus.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [openIdx]);

  const p = clientProjects[active];

  return (
    <section id="scope-of-work" className="cw">
      <header className="cw-head">
        <h2 className="cw-h2">Client work</h2>
        <p className="cw-lede">
          Business software I&apos;ve designed, built and delivered for five companies, from a sports-goods
          exporter to a real-estate firm in Surat.
        </p>
      </header>

      {/* Desktop: client index with a live preview */}
      <div className="cw-index">
        <div className="cw-side">
          <div className="cw-listwrap" ref={wrapRef}>
          <span className="cw-glider" ref={gliderRef} style={accent(p)} aria-hidden="true" />
          <ul className="cw-list">
            {clientProjects.map((q, i) => (
              <li key={q.id} style={{ ["--i"]: i } as CSSProperties}>
                <button
                  ref={(el) => { itemRefs.current[i] = el; }}
                  type="button"
                  className={`cw-item${i === active ? " is-active" : ""}`}
                  style={accent(q)}
                  aria-current={i === active ? "true" : undefined}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => open(i)}
                >
                  <span className="cw-swatch" aria-hidden="true" />
                  <span className="cw-item-text">
                    <span className="cw-item-client">{q.client}</span>
                    <span className="cw-item-project">{q.title}</span>
                    <span className="cw-item-cue">Click to open the case study</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          </div>
          <p className="cw-hint">Hover a company to open its preview.</p>
        </div>

        <div className="cw-preview" style={accent(p)} key={p.id}>
          <div className="cw-shot" onPointerMove={tilt} onPointerLeave={untilt}>
            <Image unoptimized src={p.image} alt={`${p.title}: illustration of the main screen`} fill
              sizes="(max-width: 1400px) 60vw, 720px" priority />
          </div>
          <div className="cw-preview-body">
            <p className="cw-preview-client">{p.client}</p>
            <h3 className="cw-title">{p.title}</h3>
            <p className="cw-summary">{p.cardDesc}</p>
            <ul className="cw-figures">
              {p.metrics.map((m, k) => (
                <li key={m.label} style={{ ["--k"]: k } as CSSProperties}>
                  <b><CountUp value={m.value} /></b><span>{m.label}</span>
                </li>
              ))}
            </ul>
            <dl className="cw-facts">
              <div><dt>Role</dt><dd>{shortRole(p)}</dd></div>
              <div><dt>Timeline</dt><dd>{p.timeline}</dd></div>
              <div><dt>Built with</dt><dd>{builtWith(p)}</dd></div>
            </dl>
            <button type="button" className="cw-open" onClick={() => open(active)}>
              Open case study
            </button>
          </div>
        </div>
      </div>

      {/* Mobile and narrow screens: one entry per client */}
      <ul className="cw-entries" ref={entriesRef}>
        {clientProjects.map((q, i) => (
          <li key={q.id} className="cw-entry" style={accent(q)}>
            <div className="cw-shot" onClick={() => open(i)}>
              <Image unoptimized src={q.image} alt={`${q.title}: illustration of the main screen`} fill sizes="100vw" />
            </div>
            <p className="cw-entry-client">{q.client}</p>
            <h3 className="cw-title">{q.title}</h3>
            <p className="cw-summary">{q.tagline}</p>
            <dl className="cw-facts">
              <div><dt>Timeline</dt><dd>{q.timeline}</dd></div>
              <div><dt>Built with</dt><dd>{builtWith(q)}</dd></div>
            </dl>
            <button type="button" className="cw-open" onClick={() => open(i)}>
              Open case study
            </button>
          </li>
        ))}
      </ul>

      <p className="cw-foot">Screens shown are illustrations. Real screenshots and demos are shared on request.</p>

      {openIdx !== null && (
        <CaseStudy
          p={clientProjects[openIdx]}
          index={openIdx}
          onClose={close}
          onGo={(i) => { setActive(i); setOpenIdx(i); }}
        />
      )}
    </section>
  );
}

/* ─── CASE STUDY (full-screen sheet) ─── */
function CaseStudy({ p, index, onClose, onGo }: {
  p: ClientProject; index: number; onClose: () => void; onGo: (i: number) => void;
}) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const total = clientProjects.length;
  const prev = (index - 1 + total) % total;
  const next = (index + 1) % total;

  useEffect(() => {
    closeBtn.current?.focus();
    overlay.current?.scrollTo({ top: 0 });
  }, [p.id]);

  const toContact = () => {
    onClose();
    setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 80);
  };

  return createPortal(
    <div ref={overlay} className="cs-overlay" role="dialog" aria-modal="true" aria-labelledby="cs-title" style={accent(p)}>
      <article className="cs" key={p.id}>
        <div className="cs-bar">
          <span className="cs-bar-title">{p.title}</span>
          <button ref={closeBtn} type="button" className="cs-close" onClick={onClose} aria-label="Close case study">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <header className="cs-head">
          <p className="cs-client">{p.client}</p>
          <h2 id="cs-title" className="cs-h">{p.title}</h2>
          <p className="cs-tagline">{p.tagline}</p>
          <dl className="cs-meta">
            <div><dt>Industry</dt><dd>{p.industry}</dd></div>
            <div><dt>My role</dt><dd>{p.role}</dd></div>
            <div><dt>Timeline</dt><dd>{p.timeline}</dd></div>
            <div><dt>Access</dt><dd>{p.access}</dd></div>
          </dl>
        </header>

        <figure className="cs-figure">
          <div className="cs-figure-img">
            <Image unoptimized src={p.image} alt={`${p.title}: illustration of the main screen`} width={800} height={450}
              sizes="(max-width: 900px) 100vw, 820px" style={{ width: "100%", height: "auto", display: "block" }} />
          </div>
          <figcaption>Illustration of the main screen. Real screenshots are shared on request; client data stays private.</figcaption>
        </figure>

        <ul className="cs-figures">
          {p.metrics.map((m) => (
            <li key={m.label}><b>{m.value}</b><span>{m.label}</span></li>
          ))}
        </ul>

        <Part title="Overview"><p>{p.overview}</p></Part>

        <div className="cs-two">
          <Part title="The problem"><p>{p.problem}</p></Part>
          <Part title="What I built"><p>{p.solution}</p></Part>
        </div>

        <Part title="Key features">
          <div className="cs-groups">
            {p.features.map((f) => (
              <div key={f.title} className="cs-group">
                <h4>{f.title}</h4>
                <ul>{f.items.map((it) => <li key={it}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </Part>

        {p.automation && (
          <Part title="Automation and notifications">
            <ul className="cs-bullets">{p.automation.map((a) => <li key={a}>{a}</li>)}</ul>
          </Part>
        )}

        <Part title="Hard problems I solved">
          <div className="cs-ch">
            <div className="cs-ch-head" aria-hidden="true"><span>The problem</span><span>What I did</span></div>
            {p.challenges.map((c, i) => (
              <div key={i} className="cs-ch-row">
                <p className="cs-ch-prob"><span className="cs-ch-label">Problem</span>{c.problem}</p>
                <p className="cs-ch-sol"><span className="cs-ch-label">What I did</span>{c.solution}</p>
              </div>
            ))}
          </div>
        </Part>

        {p.quality && (
          <Part title="Quality and safeguards">
            <ul className="cs-bullets">{p.quality.map((q) => <li key={q}>{q}</li>)}</ul>
          </Part>
        )}

        <Part title="Tech stack">
          <dl className="cs-stack">
            {p.stack.map((g) => (
              <div key={g.label}><dt>{g.label}</dt><dd>{g.items.join(", ")}</dd></div>
            ))}
          </dl>
        </Part>

        <Part title="Results">
          <ul className="cs-bullets">{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
        </Part>

        <Part title="What I learned">
          <ul className="cs-bullets">{p.learned.map((l) => <li key={l}>{l}</li>)}</ul>
        </Part>

        <div className="cs-cta">
          <p>Need software like this for your business? Tell me how your team works today.</p>
          <button type="button" className="cs-btn" onClick={toContact}>Get in touch</button>
        </div>

        <nav className="cs-nav" aria-label="Other case studies">
          <button type="button" onClick={() => onGo(prev)}>
            <span>Previous</span>{clientProjects[prev].title}
          </button>
          <button type="button" onClick={() => onGo(next)}>
            <span>Next</span>{clientProjects[next].title}
          </button>
        </nav>
      </article>
    </div>,
    document.body
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cs-part">
      <h3>{title}</h3>
      {children}
    </section>
  );
}
