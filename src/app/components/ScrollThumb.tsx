"use client";

import { useEffect, useRef, useState } from "react";

export default function ScrollThumb() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState({ top: 0, height: 24, visible: false });
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragging = useRef(false);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const scrollHeight = doc.scrollHeight;
      const clientHeight = window.innerHeight;
      if (scrollHeight <= clientHeight + 16) {
        setThumb((prev) => ({ ...prev, visible: false }));
        return;
      }

      const ratio = clientHeight / scrollHeight;
      const heightPct = Math.max(10, Math.min(48, ratio * 100));
      const maxScroll = scrollHeight - clientHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      const topPct = progress * (100 - heightPct);

      setThumb({ top: topPct, height: heightPct, visible: true });

      if (hideTimer.current) clearTimeout(hideTimer.current);
      if (!dragging.current) {
        hideTimer.current = setTimeout(() => {
          setThumb((prev) => ({ ...prev, visible: false }));
        }, 1200);
      }
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  const scrollToPointer = (clientY: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: ratio * maxScroll, behavior: "auto" });
  };

  return (
    <div
      ref={trackRef}
      className={`scroll-rail ${thumb.visible ? "is-active" : ""}`}
      aria-hidden="true"
      onPointerDown={(event) => {
        dragging.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        scrollToPointer(event.clientY);
      }}
      onPointerMove={(event) => {
        if (dragging.current) scrollToPointer(event.clientY);
      }}
      onPointerUp={(event) => {
        dragging.current = false;
        event.currentTarget.releasePointerCapture(event.pointerId);
      }}
    >
      <div
        className="scroll-thumb"
        style={{
          top: `${thumb.top}%`,
          height: `${thumb.height}%`,
        }}
      />
    </div>
  );
}
