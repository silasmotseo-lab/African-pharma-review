"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n/kholofelo";
import { kholofelo } from "@/lib/site";

export function KholofeloNav() {
  const pathname = usePathname();
  const t = getDictionary("en");
  const items = [
    { href: "/kholofelo", label: t.nav.overview },
    { href: "/kholofelo/how-it-works", label: t.nav.how },
    { href: "/kholofelo/find-a-trial", label: t.nav.find },
    { href: "/kholofelo/contact", label: t.nav.contact },
  ];
  return (
    <div className="border-b border-hope-dark/15 bg-hope-light">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2">
        <Link
          href="/kholofelo"
          className="font-serif text-xl font-bold text-hope-dark"
          onClick={() => window.dispatchEvent(new Event("kholofelo:logo-tap"))}
        >
          {kholofelo.name}.
        </Link>
        <nav aria-label="kholofelo" className="-mx-4 overflow-x-auto px-4">
          <ul className="flex gap-1 whitespace-nowrap">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`inline-block rounded-md px-3 py-2 text-sm font-medium ${
                    pathname === item.href ? "bg-hope-dark text-white" : "text-slate-700 hover:bg-hope-dark/10"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
