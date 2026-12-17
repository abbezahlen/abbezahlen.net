"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Moon, Sun } from "lucide-react";

export default function Header() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved
      ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;

    document.documentElement.dataset.theme = isDark ? "dark" : "light";
    const id = requestAnimationFrame(() => setDark(isDark));
    return () => cancelAnimationFrame(id);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header className="top-brand-bar">
      <Link
        className="brand-mark brand-pill glass-surface"
        href="/"
        aria-label="abbezahlen.net Startseite"
      >
        <img
          className="brand-avatar"
          src="/avatar.gif"
          alt="Abbezahlen Profilbild"
        />
        <span>
          abbezahlen<span className="brand-domain">.net</span>
        </span>
      </Link>

      <button
        type="button"
        className="theme-toggle glass-surface"
        onClick={toggleTheme}
        aria-label={dark ? "Zum hellen Modus wechseln" : "Zum dunklen Modus wechseln"}
      >
        {dark ? <Sun size={16} strokeWidth={2} /> : <Moon size={16} strokeWidth={2} />}
        <span>{dark ? "Light" : "Black"}</span>
      </button>
    </header>
  );
}
