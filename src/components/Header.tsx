"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { mainNav, site } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="scanlines bg-ink text-[10px] text-emerald-300/80">
        <div className="label mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-1.5 !text-[10px]">
          <span className="text-emerald-500/70">APR // News desk</span>
          <span className="hidden sm:inline">Johannesburg, ZA · Pharma · Research · Policy</span>
          <span className="flex items-center gap-2 text-signal">
            <span className="pulse-dot" aria-hidden="true" /> Live
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center bg-ink font-mono text-sm text-emerald-300">
            {site.shortName}
          </span>
          <span className="font-serif text-lg font-bold leading-tight text-brand-dark">
            {site.name}
          </span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`px-3 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                    isActive(pathname, item.href)
                      ? "bg-ink text-emerald-300"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-md text-slate-800 hover:bg-slate-100 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Main" className="border-t border-slate-200 md:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block border-b border-slate-100 px-3 py-3 font-mono text-sm uppercase tracking-[0.15em] ${
                    isActive(pathname, item.href) ? "bg-ink text-emerald-300" : "text-slate-800"
                  }`}
                >
                  <span className="mr-2 text-slate-400">▸</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
