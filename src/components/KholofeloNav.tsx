"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { kholofelo, kholofeloNav } from "@/lib/site";

export function KholofeloNav() {
  const pathname = usePathname();
  return (
    <div className="border-b border-hope-dark/15 bg-hope-light">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2">
        <Link href="/kholofelo" className="font-serif text-xl font-bold text-hope-dark">
          {kholofelo.name}.
        </Link>
        <nav aria-label="kholofelo" className="-mx-4 overflow-x-auto px-4">
          <ul className="flex gap-1 whitespace-nowrap">
            {kholofeloNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`inline-block rounded-md px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] ${
                    pathname === item.href ? "bg-hope-dark text-white" : "text-slate-700 hover:bg-hope/10"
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
