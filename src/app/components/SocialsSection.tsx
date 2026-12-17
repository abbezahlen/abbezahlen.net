"use client";

import { useEffect, useState } from "react";

type SocialMetrics = {
  twitch: { followers: number | null };
  tiktok: { followers: number | null };
  instagram: { followers: number | null };
  github: { followers: number | null; repos: number | null };
};

const formatCount = (value: number) =>
  new Intl.NumberFormat("de-DE").format(value);

export default function SocialsSection() {
  const [metrics, setMetrics] = useState<SocialMetrics | null>(null);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const res = await fetch("/api/socials");
        if (!res.ok) return;
        const data: SocialMetrics = await res.json();
        if (active) setMetrics(data);
      } catch {
        // Ignore transient network errors
      }
    };

    load();
    return () => {
      active = false;
    };
  }, []);

  const items = [
    {
      key: "twitch",
      name: "Twitch",
      handle: "@abbezahlen",
      url: "https://www.twitch.tv/abbezahlen",
      icon: "fi fi-brands-twitch",
      accentClass: "is-twitch",
      stat:
        metrics === null
          ? "Lädt…"
          : metrics.twitch.followers !== null
            ? `${formatCount(metrics.twitch.followers)} Follower`
            : "twitch.tv/abbezahlen",
    },
    {
      key: "tiktok",
      name: "TikTok",
      handle: "@abbezahlen",
      url: "https://www.tiktok.com/@abbezahlen",
      icon: "fi fi-brands-tik-tok",
      accentClass: "is-tiktok",
      stat:
        metrics === null
          ? "Lädt…"
          : metrics.tiktok.followers !== null
            ? `${formatCount(metrics.tiktok.followers)} Follower`
            : "tiktok.com/@abbezahlen",
    },
    {
      key: "instagram",
      name: "Instagram",
      handle: "@abbezahlen",
      url: "https://www.instagram.com/abbezahlen/",
      icon: "fi fi-brands-instagram",
      accentClass: "is-instagram",
      stat:
        metrics === null
          ? "Lädt…"
          : metrics.instagram.followers !== null
            ? `${formatCount(metrics.instagram.followers)} Follower`
            : "12,600 Follower",
    },
    {
      key: "github",
      name: "GitHub",
      handle: "@abbezahlen",
      url: "https://github.com/abbezahlen",
      icon: "fi fi-brands-github",
      accentClass: "is-github",
      stat:
        metrics === null
          ? "Lädt…"
          : metrics.github.followers !== null
            ? `${formatCount(metrics.github.followers)} Follower`
            : "github.com/abbezahlen",
    },
  ];

  return (
    <div className="socials-grid">
      {items.map((item) => (
        <a
          key={item.key}
          className="social-tile"
          href={item.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${item.name} Profil von abbezahlen öffnen`}
        >
          <div className="social-top">
            <span className={`social-icon ${item.accentClass}`} aria-hidden="true">
              <i className={item.icon} />
            </span>
            <i className="fi fi-rr-arrow-up-right social-arrow" aria-hidden="true" />
          </div>

          <div className="social-meta">
            <h3>{item.name}</h3>
            <span className="social-handle">{item.handle}</span>
            <strong className="social-stat">{item.stat}</strong>
          </div>
        </a>
      ))}
    </div>
  );
}
