import Footer from "./components/Footer";
import Header from "./components/Header";
import MagnifyingDock from "./components/MagnifyingDock";
import MinecraftTimeline from "./components/MinecraftTimeline";
import ScrollThumb from "./components/ScrollThumb";
import SocialsSection from "./components/SocialsSection";
import TwitchSection from "./components/TwitchSection";

const languages = [
  { name: "Java", icon: "devicon-java-plain colored" },
  { name: "Rust", icon: "devicon-rust-plain colored" },
  { name: "Go", icon: "devicon-go-plain colored" },
  { name: "TypeScript", icon: "devicon-typescript-plain colored" },
];

export default function Home() {
  return (
    <>
      <div className="ambient-canvas" aria-hidden="true" />

      <main className="page-shell">
        <Header />

        <section className="hero-panel glass-surface" id="top">
          <div className="hero-pills">
            <span className="glass-pill">
              <i className="fi fi-rr-cubes" aria-hidden="true" />
              Minecraft
            </span>
            <span className="glass-pill">
              <i className="fi fi-brands-twitch" aria-hidden="true" />
              Twitch
            </span>
            <span className="glass-pill">
              <i className="fi fi-rr-code-simple" aria-hidden="true" />
              Entwicklung
            </span>
          </div>

          <h1 className="hero-title">
            Ich bin
            <br />
            <span>Abbezahlen.</span>
          </h1>

          <p className="hero-lead">
            Twitch Moderator, Entwickler und Betreiber von Minecraft Servern.
          </p>

          <div className="hero-actions">
            <a className="btn-glass-primary" href="#about">
              <span>Mehr über mich</span>
              <i className="fi fi-rr-arrow-down" aria-hidden="true" />
            </a>
            <a className="btn-glass-secondary" href="#twitch">
              <span>Twitch Kanäle</span>
              <i className="fi fi-rr-arrow-up-right" aria-hidden="true" />
            </a>
          </div>
        </section>

        <div className="content-stack">
          <div className="bento-pair">
            <section className="section-card glass-surface" id="about">
              <div className="section-header">
                <div>
                  <div className="section-kicker">
                    <i className="fi fi-rr-circle-user" aria-hidden="true" />
                    <span>Über mich</span>
                  </div>
                  <h2 className="section-title">Hi, ich bin Nico.</h2>
                </div>
              </div>

              <p className="about-text">
                Ich bin <strong>Abbezahlen</strong>. Ich moderiere auf Twitch, entwickle Software und
                betreibe eigene Minecraft Server. Angefangen hat alles mit{" "}
                <strong>cavefight.de</strong>, heute arbeite ich an{" "}
                <strong>HanamiSMP.net</strong> und bin offen für neue Projekte.
              </p>
            </section>

            <section className="section-card glass-surface" id="development">
              <div className="section-header">
                <div>
                  <div className="section-kicker">
                    <i className="fi fi-rr-code-simple" aria-hidden="true" />
                    <span>Entwicklung</span>
                  </div>
                  <h2 className="section-title">Womit ich arbeite</h2>
                </div>
              </div>

              <div className="language-grid">
                {languages.map((language) => (
                  <article className="language-tile" key={language.name}>
                    <i className={`language-icon ${language.icon}`} aria-hidden="true" />
                    <h3>{language.name}</h3>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <section className="section-card glass-surface" id="minecraft">
            <div className="section-header">
              <div>
                <div className="section-kicker">
                  <i className="fi fi-rr-cubes" aria-hidden="true" />
                  <span>Minecraft</span>
                </div>
                <h2 className="section-title">Meine Serverprojekte</h2>
              </div>
              <p className="section-subtitle">
                Von cavefight.de bis zum aktuellen Projekt HanamiSMP.net.
              </p>
            </div>

            <MinecraftTimeline />
          </section>

          <section className="section-card glass-surface" id="twitch">
            <div className="section-header">
              <div>
                <div className="section-kicker">
                  <i className="fi fi-brands-twitch" aria-hidden="true" />
                  <span>Twitch Moderation</span>
                </div>
                <h2 className="section-title">Man sieht sich im Chat</h2>
              </div>
              <p className="section-subtitle">
                Bei eltheodoro0 bin ich aktuell als Moderator aktiv. Bei tthereal65 war ich zuvor im
                Team.
              </p>
            </div>

            <TwitchSection />
          </section>

          <section className="section-card glass-surface" id="socials">
            <div className="section-header">
              <div>
                <div className="section-kicker">
                  <i className="fi fi-rr-at" aria-hidden="true" />
                  <span>Socials</span>
                </div>
                <h2 className="section-title">Überall als abbezahlen</h2>
              </div>
              <p className="section-subtitle">
                Alle meine Kanäle und Profile auf einen Blick.
              </p>
            </div>

            <SocialsSection />
          </section>
        </div>

        <Footer />
        <MagnifyingDock />
        <ScrollThumb />
      </main>
    </>
  );
}
