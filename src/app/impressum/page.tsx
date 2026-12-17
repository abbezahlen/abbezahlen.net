import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import MagnifyingDock from "../components/MagnifyingDock";
import ScrollThumb from "../components/ScrollThumb";

export default function ImpressumPage() {
  return (
    <>
      <div className="ambient-canvas" aria-hidden="true" />

      <main className="page-shell">
        <Header />

        <section className="section-card glass-surface impressum-card">
          <div className="section-header">
            <div>
              <div className="section-kicker">
                <i className="fi fi-rr-document" aria-hidden="true" />
                <span>Rechtliches</span>
              </div>
              <h1 className="section-title">Impressum</h1>
            </div>

            <Link className="btn-glass-secondary" href="/">
              <ArrowLeft size={15} strokeWidth={2} />
              <span>Zurück zur Startseite</span>
            </Link>
          </div>

          <p className="impressum-lead">Angaben gemäß § 5 DDG</p>

          <div className="impressum-grid">
            <article className="impressum-block">
              <h2>Betreiber</h2>
              <p>
                Nico Hahulla
                <br />
                c/o Online-Impressum 8234
                <br />
                Europaring 90
                <br />
                53757 Sankt Augustin
                <br />
                Deutschland
              </p>
            </article>

            <article className="impressum-block">
              <h2>Kontakt</h2>
              <p>
                E-Mail:{" "}
                <a className="impressum-link" href="mailto:abbezahlen@proton.me">
                  abbezahlen@proton.me
                </a>
              </p>
            </article>

            <article className="impressum-block">
              <h2>Verbraucherstreitbeilegung</h2>
              <p>
                Wir sind zur Teilnahme an einem Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle weder verpflichtet noch bereit.
              </p>
            </article>
          </div>
        </section>

        <Footer />
        <MagnifyingDock />
        <ScrollThumb />
      </main>
    </>
  );
}
