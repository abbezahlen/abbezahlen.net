"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AtSign,
  Blocks,
  Code2,
  FileText,
  House,
  MessageCircle,
  UserRound,
} from "lucide-react";

const DOCK = [
  { key: "top", label: "Start", href: "/#top", Icon: House },
  { key: "about", label: "Über mich", href: "/#about", Icon: UserRound },
  { key: "development", label: "Entwicklung", href: "/#development", Icon: Code2 },
  { key: "minecraft", label: "Minecraft", href: "/#minecraft", Icon: Blocks },
  { key: "twitch", label: "Twitch", href: "/#twitch", Icon: MessageCircle },
  { key: "socials", label: "Socials", href: "/#socials", Icon: AtSign },
  { key: "impressum", label: "Impressum", href: "/impressum", Icon: FileText },
];

export default function MagnifyingDock() {
  const pathname = usePathname();
  const bar = useRef<HTMLElement>(null);
  const [pointerX, setPointerX] = useState<number | null>(null);
  const [centers, setCenters] = useState<number[]>([]);
  const [active, setActive] = useState("top");

  const measureCenters = () => {
    const items = bar.current?.querySelectorAll<HTMLElement>(".gdock-item");
    if (!items?.length) return;
    setCenters(
      Array.from(items, (item) => {
        const rect = item.getBoundingClientRect();
        return rect.left + rect.width / 2;
      }),
    );
  };

  useEffect(() => {
    if (pathname === "/impressum") {
      const frame = requestAnimationFrame(() => setActive("impressum"));
      return () => cancelAnimationFrame(frame);
    }

    const sectionIds = DOCK.filter((item) => item.key !== "impressum").map((item) => item.key);

    const updateActive = () => {
      if (window.scrollY < 48) {
        setActive("top");
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28;
      if (atBottom) {
        setActive("socials");
        return;
      }

      const marker = window.scrollY + window.innerHeight * 0.34;
      let current = "top";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) {
          current = id;
        }
      }
      setActive(current);
    };

    const frame = requestAnimationFrame(updateActive);
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [pathname]);

  const currentActive = pathname === "/impressum" ? "impressum" : active;

  return (
    <nav
      className="gdock"
      aria-label="Seitenabschnitte"
      ref={bar}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          measureCenters();
          setPointerX(event.clientX);
        }
      }}
      onPointerMove={(event) => {
        if (event.pointerType === "mouse") {
          if (!centers.length) measureCenters();
          setPointerX(event.clientX);
        }
      }}
      onPointerLeave={() => setPointerX(null)}
    >
      {DOCK.map(({ key, label, href, Icon }, index) => {
        const center = centers[index];
        const distance =
          pointerX === null || center === undefined ? 99 : Math.abs(pointerX - center) / 52;
        const influence = distance > 2 ? 0 : (1 + Math.cos((Math.PI * distance) / 2)) / 2;
        const scale = 1 + 0.28 * influence;
        const isCurrent = currentActive === key;

        return (
          <Link
            key={key}
            className="gdock-item"
            href={href}
            aria-label={label}
            aria-current={isCurrent ? "page" : undefined}
            data-active={isCurrent}
            style={{ "--dock-scale": scale, "--dock-lift": `${5 * influence}px` } as React.CSSProperties}
            onClick={(event) => {
              if (key === "impressum" || pathname !== "/") return;
              event.preventDefault();
              setActive(key);
              if (key === "top") {
                window.scrollTo({ top: 0, behavior: "smooth" });
                return;
              }
              document.getElementById(key)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            <span className="gdock-glyph">
              <Icon size={20} strokeWidth={1.8} />
            </span>
            <span className="gdock-dot" />
            <span className="gdock-label">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
