"use client";

import { useEffect, useRef, useState } from "react";

// A small hidden treat: type "hope" anywhere on the site (or tap the
// kholofelo logo five times quickly) and a game-style "cheat activated" toast
// appears. It never blocks anything and disappears on its own.
export function EasterEgg() {
  const [show, setShow] = useState(false);
  const buffer = useRef("");
  const taps = useRef<number[]>([]);

  useEffect(() => {
    function trigger() {
      setShow(true);
      window.setTimeout(() => setShow(false), 3200);
    }
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if (e.key.length !== 1) return;
      buffer.current = (buffer.current + e.key.toLowerCase()).slice(-4);
      if (buffer.current === "hope") trigger();
    }
    function onLogoTap() {
      const now = Date.now();
      taps.current = [...taps.current.filter((t) => now - t < 1500), now];
      if (taps.current.length >= 5) {
        taps.current = [];
        trigger();
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("kholofelo:logo-tap", onLogoTap);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("kholofelo:logo-tap", onLogoTap);
    };
  }, []);

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
      {show && (
        <p className="cheat-toast rounded-md border border-amber-300/60 bg-[#10201a]/95 px-4 py-3 font-mono text-sm uppercase tracking-[0.15em] text-amber-200 shadow-lg">
          Cheat activated · +100 hope
        </p>
      )}
    </div>
  );
}
