"use client";

import { useEffect, useRef, useState } from "react";

export default function MinecraftTimeline() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      const frame = requestAnimationFrame(() => setRevealed(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`mc-timeline ${revealed ? "is-revealed" : ""}`}
    >
      <article className="mc-node mc-node-left mc-step-1">
        <div className="mc-node-content">
          <div className="mc-node-head">
            <img
              className="mc-head-logo"
              src="/cavefight-v1-logo.jpg"
              alt="Cavefight V1 Logo"
              loading="lazy"
            />
            <div className="minecraft-meta">
              <h3>cavefight.de</h3>
              <span>Allererstes Projekt</span>
            </div>
          </div>

          <div className="stats-row">
            <div className="stat-box">
              <strong>550</strong>
              <span>Spieler gleichzeitig</span>
            </div>
            <div className="stat-box">
              <strong>350</strong>
              <span>Spieler im Schnitt</span>
            </div>
          </div>
        </div>
      </article>

      <div className="mc-connector mc-connector-1" aria-hidden="true">
        <svg viewBox="0 0 260 76" fill="none" className="mc-arrow-svg mc-arrow-desktop">
          <defs>
            <linearGradient id="mcArrowGrad1" x1="0" y1="0" x2="260" y2="76" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0, 122, 255, 0.35)" />
              <stop offset="100%" stopColor="#ff3b30" />
            </linearGradient>
          </defs>
          <path
            className="mc-arrow-path"
            d="M 48 6 C 48 44, 212 28, 212 64"
            stroke="url(#mcArrowGrad1)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            className="mc-arrow-head"
            d="M 204 57 L 212 66 L 220 57"
            stroke="#ff3b30"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <svg viewBox="0 0 40 48" fill="none" className="mc-arrow-svg mc-arrow-mobile">
          <path
            className="mc-arrow-path"
            d="M 20 4 L 20 40"
            stroke="#ff3b30"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            className="mc-arrow-head"
            d="M 13 33 L 20 42 L 27 33"
            stroke="#ff3b30"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <article className="mc-node mc-node-right mc-step-2">
        <div className="mc-node-content">
          <div className="mc-node-head">
            <img
              className="mc-head-logo"
              src="/cavefight-logo.png"
              alt="Cavefight V2 Logo"
              loading="lazy"
            />
            <div className="minecraft-meta">
              <h3>
                <span className="mc-strike">cavefight.de V2</span>
              </h3>
              <span>Wurde nicht released</span>
            </div>
          </div>
          <p className="mc-node-desc">
            Geplanter Neu Release von cavefight.de, die am Ende aber nicht veröffentlicht wurde.
          </p>
        </div>
      </article>

      <div className="mc-connector mc-connector-2" aria-hidden="true">
        <svg viewBox="0 0 260 76" fill="none" className="mc-arrow-svg mc-arrow-desktop">
          <defs>
            <linearGradient id="mcArrowGrad2" x1="260" y1="0" x2="0" y2="76" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(0, 122, 255, 0.35)" />
              <stop offset="100%" stopColor="#d9538f" />
            </linearGradient>
          </defs>
          <path
            className="mc-arrow-path"
            d="M 212 6 C 212 44, 48 28, 48 64"
            stroke="url(#mcArrowGrad2)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            className="mc-arrow-head"
            d="M 40 57 L 48 66 L 56 57"
            stroke="#d9538f"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <svg viewBox="0 0 40 48" fill="none" className="mc-arrow-svg mc-arrow-mobile">
          <path
            className="mc-arrow-path"
            d="M 20 4 L 20 40"
            stroke="#d9538f"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            className="mc-arrow-head"
            d="M 13 33 L 20 42 L 27 33"
            stroke="#d9538f"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <article className="mc-node mc-node-featured mc-step-3">
        <div className="mc-node-content">
          <div className="mc-node-head">
            <span className="mc-mystery-logo" aria-hidden="true">?</span>
            <div className="minecraft-meta">
              <h3>???</h3>
              <span>Aktuellstes Projekt</span>
            </div>
          </div>

          <p className="mc-node-desc">
            Mein aktuelles Minecraft Projekt. Noch nicht öffentlich.
          </p>

          <div className="mc-live-grid">
            <div className="mc-live-card">
              <span className="live-dot" aria-hidden="true" />
              <span className="mc-live-info">
                <strong>???</strong>
                <span>Noch nicht veröffentlicht</span>
              </span>
            </div>

            <div className="mc-live-card">
              <span className="discord-badge" aria-hidden="true">
                <i className="fi fi-brands-discord" />
              </span>
              <span className="mc-live-info">
                <strong>???</strong>
                <span>Discord folgt</span>
              </span>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
