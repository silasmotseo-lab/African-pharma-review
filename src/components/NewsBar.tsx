"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { newsNav, site } from "@/lib/site";

// Bar at the top of the African Pharma Review news section.
export function NewsBar() {
  const pathname = usePathname();
  return (
    <div className="border-b border-slate-200 bg-brand-dark text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2">
        <Link href="/news" className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded bg-white text-[11px] font-bold text-brand-dark">{site.shortName}</span>
          <span className="font-serif text-lg font-bold">{site.name}</span>
        </Link>
        <nav aria-label="News sections" className="-mx-4 overflow-x-auto px-4">
          <ul className="flex gap-1 whitespace-nowrap">
            {newsNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`inline-block rounded-md px-3 py-2 text-sm ${
                    pathname === item.href ? "bg-white/15 font-semibold" : "text-white/80 hover:bg-white/10 hover:text-white"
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
