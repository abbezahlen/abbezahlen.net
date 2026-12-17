"use client";

import { useEffect, useRef, useState } from "react";

type HanamiLive = {
  minecraft: {
    online: boolean;
    playersOnline: number | null;
    playersMax: number | null;
  };
  discord: {
    online: number | null;
    members: number | null;
  };
};

export default function MinecraftTimeline() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [live, setLive] = useState<HanamiLive | null>(null);
  const [copied, setCopied] = useState(false);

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

  useEffect(() => {
    let active = true;

    const loadStatus = async () => {
      try {
        const res = await fetch("/api/hanami");
        if (!res.ok) return;
        const data: HanamiLive = await res.json();
        if (active) setLive(data);
      } catch {
        // Ignore transient network errors
      }
    };

    loadStatus();
    const timer = setInterval(loadStatus, 60_000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const copyServerIp = async () => {
    try {
      await navigator.clipboard.writeText("hanamismp.net");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const mcOnline = live?.minecraft.online ?? false;
  const mcPlayersText =
    live === null
      ? "Status wird geladen…"
      : mcOnline && live.minecraft.playersOnline !== null
        ? live.minecraft.playersMax !== null
          ? `${live.minecraft.playersOnline} / ${live.minecraft.playersMax} Spieler online`
          : `${live.minecraft.playersOnline} Spieler online`
        : "Aktuell offline";

  const discordCountText =
    live === null
      ? "Status wird geladen…"
      : live.discord.online !== null && live.discord.members !== null
        ? `${live.discord.online} online · ${live.discord.members} Mitglieder`
        : live.discord.members !== null
          ? `${live.discord.members} Mitglieder`
          : "Community beitreten";

  return (
    <div
      ref={rootRef}
      className={`mc-timeline ${revealed ? "is-revealed" : ""}`}
    >
      {/* Schritt 1: cavefight.de */}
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

      {/* Animierter Pfeil 1: Links -> Rechts */}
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

      {/* Schritt 2: cavefight.de V2 (animiert rot durchgestrichen) */}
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

      {/* Animierter Pfeil 2: Rechts -> Links/Mitte */}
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

      {/* Schritt 3: HanamiSMP.net */}
      <article className="mc-node mc-node-featured mc-step-3">
        <div className="mc-node-content">
          <div className="mc-node-head">
            <img
              className="mc-head-logo mc-head-logo-hanami"
              src="/hanamismp-logo.jpg"
              alt="HanamiSMP Logo"
              loading="lazy"
            />
            <div className="minecraft-meta">
              <h3>HanamiSMP.net</h3>
              <span>Aktuellstes Projekt</span>
            </div>
          </div>

          <p className="mc-node-desc">
            Mein aktuelles Minecraft Projekt unter HanamiSMP.net.
          </p>

          <div className="hanami-live-grid">
            <button
              type="button"
              className="hanami-live-card"
              onClick={copyServerIp}
              aria-label="Server Adresse hanamismp.net kopieren"
            >
              <span className={`live-dot ${mcOnline ? "is-online" : ""}`} aria-hidden="true" />
              <span className="hanami-live-info">
                <strong>{copied ? "IP kopiert!" : "hanamismp.net"}</strong>
                <span>{mcPlayersText}</span>
              </span>
              <i className="fi fi-rr-copy hanami-live-icon" aria-hidden="true" />
            </button>

            <a
              className="hanami-live-card"
              href="https://discord.gg/hanamismp"
              target="_blank"
              rel="noreferrer"
              aria-label="HanamiSMP Discord beitreten"
            >
              <span className="discord-badge" aria-hidden="true">
                <i className="fi fi-brands-discord" />
              </span>
              <span className="hanami-live-info">
                <strong>discord.gg/hanamismp</strong>
                <span>{discordCountText}</span>
              </span>
              <i className="fi fi-rr-arrow-up-right hanami-live-icon" aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
