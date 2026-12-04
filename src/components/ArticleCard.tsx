import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/content/articles";
import { fileNo, formatDate } from "@/content/articles";
import { getCategory } from "@/content/categories";

export function CategoryTag({ slug }: { slug: string }) {
  const cat = getCategory(slug);
  if (!cat) return null;
  return (
    <Link href={`/news/category/${cat.slug}`} className="label relative z-10 text-brand hover:underline">
      {cat.label}
    </Link>
  );
}

// Picture for an article. Without a photo it shows a dark "case file" panel.
export function ArticleImage({ article, priority = false }: { article: Article; priority?: boolean }) {
  const cat = getCategory(article.category);
  return (
    <div className="scanlines relative aspect-[16/9] overflow-hidden border border-ink-line bg-ink">
      {article.image ? (
        <Image src={article.image} alt="" fill className="object-cover" priority={priority} sizes="(min-width: 768px) 50vw, 100vw" />
      ) : (
        <>
          <div className={`absolute inset-0 bg-gradient-to-br opacity-40 ${cat?.color ?? "from-slate-600 to-slate-800"}`} />
          <span className="label absolute left-3 top-3 text-emerald-300/80">{"// "}{fileNo(article)}</span>
          <span className="absolute bottom-3 left-3 font-serif text-2xl font-bold uppercase text-white/40 sm:text-3xl">{cat?.label}</span>
        </>
      )}
      {article.stamp && (
        <span className="stamp absolute right-3 top-3 z-10 bg-ink/40 text-stamp">{article.stamp}</span>
      )}
    </div>
  );
}

export function ArticleCard({ article, large = false }: { article: Article; large?: boolean }) {
  return (
    <article className="group relative flex flex-col gap-3">
      <ArticleImage article={article} priority={large} />
      <div className="flex flex-col gap-1.5">
        <p className="flex flex-wrap items-center gap-x-2">
          <CategoryTag slug={article.category} />
          <span className="label text-slate-400">· <time dateTime={article.date}>{formatDate(article.date)}</time></span>
        </p>
        <h3 className={`font-serif font-bold leading-tight text-slate-900 group-hover:underline ${large ? "text-2xl sm:text-4xl" : "text-xl"}`}>
          <Link href={`/news/${article.slug}`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h3>
        <p className={`text-slate-600 ${large ? "text-base" : "text-sm"}`}>{article.excerpt}</p>
      </div>
    </article>
  );
}

// Compact "git log" style list of headlines.
export function NewsLog({ articles }: { articles: Article[] }) {
  return (
    <ol className="scanlines border border-ink-line bg-ink p-4 font-mono text-sm sm:p-5">
      {articles.map((a, i) => (
        <li key={a.slug} className="flex gap-3 py-1.5 sm:gap-4">
          <span className="shrink-0 text-signal">{fileNo(a)}</span>
          <Link href={`/news/${a.slug}`} className={`relative z-10 hover:underline ${i === 0 ? "text-emerald-300" : "text-slate-300"}`}>
            {a.title}
          </Link>
        </li>
      ))}
    </ol>
  );
}
