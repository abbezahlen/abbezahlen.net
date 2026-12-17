"use client";

import { useEffect, useState } from "react";

type ChannelStatus = {
  login: string;
  isLive: boolean;
  title: string | null;
  game: string | null;
  viewers: number | null;
  followers: number | null;
  logo: string | null;
};

type TwitchPayload = {
  channels: {
    abbezahlen: ChannelStatus;
    eltheodoro0: ChannelStatus;
    tthereal65: ChannelStatus;
  };
};

const CHANNELS = [
  {
    name: "eltheodoro0",
    badge: "Aktuell · Moderator",
    summary: "Aktive Chatmoderation und Community Support im Livestream.",
    image:
      "https://static-cdn.jtvnw.net/jtv_user_pictures/1d5b9d3a-1daa-46a9-8bba-6e88d7fbf376-profile_image-600x600.png",
    url: "https://www.twitch.tv/eltheodoro0",
    isCurrent: true,
  },
  {
    name: "tthereal65",
    badge: "Zuvor · Moderator",
    summary: "Frühere Moderation im Chat und Unterstützung rund um den Stream.",
    image:
      "https://static-cdn.jtvnw.net/jtv_user_pictures/c9d4df91-9714-406f-b622-6266316d56b2-profile_image-600x600.png",
    url: "https://www.twitch.tv/tthereal65",
    isCurrent: false,
  },
] as const;

const formatNumber = (value: number) =>
  new Intl.NumberFormat("de-DE").format(value);

export default function TwitchSection() {
  const [liveMap, setLiveMap] = useState<TwitchPayload["channels"] | null>(null);

  useEffect(() => {
    let active = true;

    const load = async () => {
      try {
        const res = await fetch("/api/twitch");
        if (!res.ok) return;
        const data: TwitchPayload = await res.json();
        if (active && data?.channels) setLiveMap(data.channels);
      } catch {
        // Ignore transient network errors
      }
    };

    load();
    const timer = setInterval(load, 60_000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  const selfChannel = liveMap?.abbezahlen;

  return (
    <div className="twitch-stack">
      <a
        className="channel-tile channel-self-card"
        href="https://www.twitch.tv/abbezahlen"
        target="_blank"
        rel="noreferrer"
        aria-label="Abbezahlen auf Twitch öffnen"
      >
        {selfChannel?.logo && (
          <div className={`channel-avatar-wrap ${selfChannel.isLive ? "is-live" : ""}`}>
            <img
              className="channel-avatar channel-self-avatar"
              src={selfChannel.logo}
              alt="Profilbild von Abbezahlen auf Twitch"
              loading="lazy"
            />
          </div>
        )}

        <div className="channel-self-main">
          <div className="channel-badges">
            <span className="channel-pill is-current">Eigener Kanal</span>
            <span className="channel-pill">Pause · vielleicht bald zurück</span>
          </div>
          <strong className="channel-name">Abbezahlen auf Twitch</strong>
          <p className="channel-summary">
            Ich habe früher selbst auf Twitch gestreamt, später aber damit aufgehört. Vielleicht
            fange ich bald wieder an.
          </p>
        </div>

        <div className="channel-self-stat">
          <strong>~100</strong>
          <span>Zuschauer im Schnitt</span>
        </div>
      </a>

      <div className="channel-grid">
      {CHANNELS.map((channel) => {
        const live = liveMap?.[channel.name];
        const isLive = live?.isLive ?? false;

        return (
          <a
            className={`channel-tile ${channel.isCurrent ? "is-current" : "is-past"}`}
            href={channel.url}
            target="_blank"
            rel="noreferrer"
            key={channel.name}
            aria-label={`${channel.name} auf Twitch öffnen`}
          >
            <div className="channel-top">
              <div className={`channel-avatar-wrap ${isLive ? "is-live" : ""}`}>
                <img
                  className="channel-avatar"
                  src={channel.image}
                  alt={`Profilbild von ${channel.name}`}
                  loading="lazy"
                />
              </div>

              <div className="channel-head-meta">
                <div className="channel-badges">
                  <span className={`channel-pill ${channel.isCurrent ? "is-current" : ""}`}>
                    {channel.badge}
                  </span>

                  {live && (
                    <span className={`channel-stream-pill ${isLive ? "is-live" : ""}`}>
                      <span className="stream-dot" aria-hidden="true" />
                      {isLive
                        ? live.viewers !== null
                          ? `Live · ${formatNumber(live.viewers)} Zuschauer`
                          : "Live"
                        : "Offline"}
                    </span>
                  )}
                </div>

                <strong className="channel-name">{channel.name}</strong>
              </div>

              <span className="channel-arrow" aria-hidden="true">
                <i className="fi fi-rr-arrow-up-right" />
              </span>
            </div>

            <p className="channel-summary">
              {isLive && live?.title ? live.title : channel.summary}
            </p>

            <div className="channel-footer">
              <span>
                {isLive && live?.game
                  ? live.game
                  : live?.followers !== null && live?.followers !== undefined
                    ? `${formatNumber(live.followers)} Follower`
                    : "twitch.tv/" + channel.name}
              </span>
              <span className="channel-cta">Kanal öffnen</span>
            </div>
          </a>
        );
      })}
      </div>
    </div>
  );
}
