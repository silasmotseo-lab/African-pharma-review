import Link from "next/link";
import type { Article } from "@/content/articles";
import { categories } from "@/content/categories";
import { AdSlot } from "./AdSlot";
import { ArticleCard } from "./ArticleCard";

export function NewsList({ title, articles, activeCategory }: { title: string; articles: Article[]; activeCategory?: string }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <AdSlot slot="leaderboard" className="mb-8" />
      <h1 className="font-serif text-3xl font-bold sm:text-4xl">{title}</h1>

      <nav aria-label="Topics" className="-mx-4 mt-4 overflow-x-auto px-4">
        <ul className="flex gap-2 whitespace-nowrap pb-2">
          <li>
            <Link href="/news" className={`inline-block rounded-full border px-4 py-2 text-sm ${!activeCategory ? "border-brand bg-brand text-white" : "border-slate-300 text-slate-700 hover:border-brand"}`}>
              All
            </Link>
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/news/category/${c.slug}`}
                className={`inline-block rounded-full border px-4 py-2 text-sm ${activeCategory === c.slug ? "border-brand bg-brand text-white" : "border-slate-300 text-slate-700 hover:border-brand"}`}
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_300px]">
        {articles.length ? (
          <div className="grid gap-8 sm:grid-cols-2">
            {articles.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        ) : (
          <p className="text-slate-600">No stories in this topic yet.</p>
        )}
        <div>
          <div className="lg:sticky lg:top-24">
            <AdSlot slot="sidebar" />
          </div>
        </div>
      </div>
    </div>
  );
}
