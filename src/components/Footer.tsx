import Link from "next/link";
import { kholofelo, mainNav, site } from "@/lib/site";
import { categories } from "@/content/categories";

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-lg font-bold text-white">{site.name}</p>
          <p className="mt-2 text-sm text-slate-300">{site.tagline}</p>
        </div>
        <div>
          <p className="label text-emerald-500/80">{"// "}Pages</p>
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
          <p className="label text-emerald-500/80">{"// "}Topics</p>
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
          <p className="label text-emerald-500/80">{"// "}Contact</p>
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
      <div className="border-t border-ink-line">
        <div className="label mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-4 py-4 !text-[10px] !tracking-[0.2em] text-slate-500">
          <span>© 2026 {site.name} · {kholofelo.name} technologies</span>
          <span className="flex items-center gap-2 text-signal">
            <span className="pulse-dot" aria-hidden="true" /> News desk active
          </span>
          <span>Not medical advice</span>
        </div>
      </div>
    </footer>
  );
}
