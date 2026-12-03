"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { clientProjects, type ClientProject } from "./clientProjects";

type Accent = CSSProperties & { ["--pc"]?: string };

/* ─── SCOPE OF WORK — client project cards + full case study ─── */
export default function ClientWorkSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement | null;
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

  return (
    <section id="scope-of-work" className="cw-section">
      <div className="cw-head">
        <div className="cw-eyebrow">/ SCOPE OF WORK</div>
        <h2 className="scroll-blue-h cw-h2">Client Projects</h2>
        <p className="cw-intro">
          Production systems I&apos;ve designed, built and delivered for real businesses: manufacturing, exports,
          jewellery, real estate and sales teams. Open any project for the full scope, the hard problems and the results.
        </p>
      </div>

      <div className="cw-grid">
        {clientProjects.map((p, i) => (
          <ClientCard key={p.id} p={p} index={i} onOpen={() => open(i)} />
        ))}
      </div>

      <p className="cw-note">
        Screenshots and demos are shared on request. Client data stays private.
      </p>

      {openIdx !== null && (
        <CaseStudy
          p={clientProjects[openIdx]}
          index={openIdx}
          total={clientProjects.length}
          onClose={close}
          onGo={(i) => setOpenIdx(i)}
        />
      )}
    </section>
  );
}

/* ─── CARD ─── */
function ClientCard({ p, index, onOpen }: { p: ClientProject; index: number; onOpen: () => void }) {
  return (
    <article
      className="cw-card"
      style={{ ["--pc"]: p.color, animationDelay: `${index * 0.08}s` } as Accent}
      role="button"
      tabIndex={0}
      aria-label={`Open case study: ${p.title}`}
      onClick={onOpen}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onOpen(); } }}
    >
      <div className="cw-card-top" style={{ background: p.gradient }}>
        <Image src={p.image} alt={`${p.title}: illustration of the main screen`} fill
          sizes="(max-width: 900px) 100vw, 560px" className="cw-card-img" />
        <span className="cw-cat">{p.category}</span>
        <span className="cw-ico" aria-hidden>{p.icon}</span>
      </div>

      <div className="cw-card-body">
        <div className="cw-client"><b>{p.client}</b> · {p.industry}</div>
        <h3 className="cw-title">{p.title}</h3>
        <p className="cw-tagline">{p.tagline}</p>
        <p className="cw-desc">{p.cardDesc}</p>

        <div className="cw-metrics">
          {p.metrics.map((m) => (
            <div key={m.label} className="cw-metric">
              <b>{m.value}</b>
              <span>{m.label}</span>
            </div>
          ))}
        </div>

        <div className="cw-scope-label">Scope delivered</div>
        <div className="cw-chips">
          {p.features.map((f) => (
            <span key={f.title} className="cw-chip">{f.icon} {f.title}</span>
          ))}
        </div>

        <div className="cw-foot">
          <span>⏱ {p.timeline}</span>
          <span className="cw-cta">View case study →</span>
        </div>
      </div>
    </article>
  );
}

/* ─── FULL CASE STUDY (full-screen sheet) ─── */
function CaseStudy({ p, index, total, onClose, onGo }: {
  p: ClientProject; index: number; total: number;
  onClose: () => void; onGo: (i: number) => void;
}) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    closeBtn.current?.focus();
    sheet.current?.scrollTo({ top: 0 });
  }, [p.id]);

  const prev = (index - 1 + total) % total;
  const next = (index + 1) % total;

  const toContact = () => {
    onClose();
    setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 80);
  };

  return createPortal(
    <div ref={sheet} className="cw-overlay" role="dialog" aria-modal="true" aria-labelledby="cw-cs-title"
      style={{ ["--pc"]: p.color } as Accent}>
      <div className="cw-sheet">
        {/* Sticky header */}
        <div className="cw-bar">
          <div className="cw-bar-left">
            <span className="cw-bar-ico" aria-hidden>{p.icon}</span>
            <div style={{ minWidth: 0 }}>
              <div className="cw-bar-cat">Case study · {p.category}</div>
              <div className="cw-bar-title">{p.title}</div>
            </div>
          </div>
          <button ref={closeBtn} className="cw-close" onClick={onClose} aria-label="Close case study">✕</button>
        </div>

        {/* Hero */}
        <div className="cw-hero" style={{ background: p.gradient }}>
          <div className="cw-hero-client">{p.client} · {p.industry}</div>
          <h2 id="cw-cs-title" className="cw-hero-title">{p.title}</h2>
          <p className="cw-hero-tag">{p.tagline}</p>
          <div className="cw-hero-metrics">
            {p.metrics.map((m) => (
              <div key={m.label}><b>{m.value}</b><span>{m.label}</span></div>
            ))}
          </div>
        </div>

        <figure className="cw-shot">
          <Image src={p.image} alt={`${p.title}: illustration of the main screen`} width={800} height={450}
            sizes="(max-width: 900px) 100vw, 860px" style={{ width: "100%", height: "auto", display: "block" }} />
          <figcaption>Illustration of the main screen. Real screenshots are shared on request; client data stays private.</figcaption>
        </figure>

        <div className="cw-body">
          {/* Quick facts */}
          <div className="cw-facts">
            <Fact k="Client" v={p.client} />
            <Fact k="My role" v={p.role} />
            <Fact k="Timeline" v={p.timeline} />
            <Fact k="Access" v={p.access} />
          </div>

          <Block label="Overview">
            <p className="cw-p">{p.overview}</p>
          </Block>

          <div className="cw-ps">
            <div className="cw-ps-card cw-ps-problem">
              <div className="cw-ps-label">The problem</div>
              <p>{p.problem}</p>
            </div>
            <div className="cw-ps-card cw-ps-solution">
              <div className="cw-ps-label">The solution</div>
              <p>{p.solution}</p>
            </div>
          </div>

          <Block label="Key features">
            <div className="cw-feat-grid">
              {p.features.map((f) => (
                <div key={f.title} className="cw-feat">
                  <div className="cw-feat-title"><span aria-hidden>{f.icon}</span> {f.title}</div>
                  <ul>{f.items.map((it) => <li key={it}>{it}</li>)}</ul>
                </div>
              ))}
            </div>
          </Block>

          {p.automation && (
            <Block label="Automation & notifications">
              <ul className="cw-list cw-list-bolt">{p.automation.map((a) => <li key={a}>{a}</li>)}</ul>
            </Block>
          )}

          <Block label="Challenges & how I solved them">
            <div className="cw-ch">
              {p.challenges.map((c, i) => (
                <div key={i} className="cw-ch-row">
                  <div className="cw-ch-prob"><span>Problem</span>{c.problem}</div>
                  <div className="cw-ch-arrow" aria-hidden>→</div>
                  <div className="cw-ch-sol"><span>Solution</span>{c.solution}</div>
                </div>
              ))}
            </div>
          </Block>

          {p.quality && (
            <Block label="Quality & safeguards">
              <ul className="cw-list cw-list-shield">{p.quality.map((q) => <li key={q}>{q}</li>)}</ul>
            </Block>
          )}

          <Block label="Tech stack">
            <div className="cw-stack">
              {p.stack.map((g) => (
                <div key={g.label} className="cw-stack-row">
                  <div className="cw-stack-label">{g.label}</div>
                  <div className="cw-stack-items">
                    {g.items.map((t) => <span key={t}>{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </Block>

          <Block label="Results & impact">
            <ul className="cw-list cw-list-check">{p.results.map((r) => <li key={r}>{r}</li>)}</ul>
          </Block>

          <Block label="What I learned">
            <ul className="cw-list cw-list-dot">{p.learned.map((l) => <li key={l}>{l}</li>)}</ul>
          </Block>

          <div className="cw-tags">
            {p.tags.map((t) => <span key={t}>#{t.replace(/\s+/g, "")}</span>)}
          </div>

          {/* CTA */}
          <div className="cw-cta-box" style={{ background: p.gradient }}>
            <div>
              <b>Need a system like this for your business?</b>
              <span>Tell me how your team works today. I&apos;ll reply within 24 hours.</span>
            </div>
            <button onClick={toContact}>Let&apos;s talk →</button>
          </div>

          {/* Prev / next */}
          {total > 1 && (
            <div className="cw-nav">
              <button onClick={() => onGo(prev)}>← {clientProjects[prev].title}</button>
              <button onClick={() => onGo(next)}>{clientProjects[next].title} →</button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

function Fact({ k, v }: { k: string; v: string }) {
  return (
    <div className="cw-fact">
      <span>{k}</span>
      <b>{v}</b>
    </div>
  );
}

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="cw-block">
      <h3 className="cw-block-h"><i aria-hidden />{label}</h3>
      {children}
    </section>
  );
}
