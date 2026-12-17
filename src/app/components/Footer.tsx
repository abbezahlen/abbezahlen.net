import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer glass-surface">
      <Link className="brand-mark" href="/">
        <img
          className="brand-avatar"
          src="/avatar.gif"
          alt="Abbezahlen Profilbild"
        />
        <span>
          abbezahlen<span className="brand-domain">.net</span>
        </span>
      </Link>

      <div className="footer-links">
        <Link href="/impressum">Impressum</Link>
        <span>© 2026 Abbezahlen</span>
      </div>
    </footer>
  );
}
