import Link from "next/link";
import { kholofelo, mainNav, site } from "@/lib/site";
import { categories } from "@/content/categories";

export function Footer() {
  return (
    <footer className="mt-auto bg-hope-dark text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-lg font-bold text-white">{kholofelo.name}.</p>
          <p className="mt-2 text-sm text-slate-300">{kholofelo.tagline}</p>
          <p className="mt-4 font-serif font-bold text-white">{site.name}</p>
          <p className="mt-1 text-sm text-slate-300">{site.tagline}</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white">Pages</p>
          <ul className="mt-3 space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white">News topics</p>
          <ul className="mt-3 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/news/category/${c.slug}`} className="hover:text-white hover:underline">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white">Contact</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              News and adverts:{" "}
              <a href={`mailto:${site.email}`} className="underline hover:text-white">
                {site.email}
              </a>
            </li>
            <li>
              Clinical trials ({kholofelo.name}):{" "}
              <a href={`mailto:${kholofelo.email}`} className="underline hover:text-white">
                {kholofelo.email}
              </a>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-white hover:underline">
                Privacy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-slate-400">
          © 2026 {kholofelo.name} technologies and {site.name}. All rights reserved. Information on this
          site is not medical advice.
        </p>
      </div>
    </footer>
  );
}
