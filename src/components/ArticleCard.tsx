import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/content/articles";
import { formatDate } from "@/content/articles";
import { getCategory } from "@/content/categories";

export function CategoryTag({ slug }: { slug: string }) {
  const cat = getCategory(slug);
  if (!cat) return null;
  return (
    <Link
      href={`/news/category/${cat.slug}`}
      className="relative z-10 text-xs font-semibold uppercase tracking-wide text-brand hover:underline"
    >
      {cat.label}
    </Link>
  );
}

export function ArticleImage({ article, priority = false }: { article: Article; priority?: boolean }) {
  const cat = getCategory(article.category);
  return (
    <div className={`relative aspect-[16/9] overflow-hidden rounded-md bg-gradient-to-br ${cat?.color ?? "from-slate-600 to-slate-800"}`}>
      {article.image ? (
        <Image src={article.image} alt="" fill className="object-cover" priority={priority} sizes="(min-width: 768px) 50vw, 100vw" />
      ) : (
        <span className="absolute bottom-2 left-3 font-serif text-2xl font-bold text-white/30">{cat?.label}</span>
      )}
    </div>
  );
}

export function ArticleCard({ article, large = false }: { article: Article; large?: boolean }) {
  return (
    <article className="group relative flex flex-col gap-3">
      <ArticleImage article={article} priority={large} />
      <div className="flex flex-col gap-1">
        <CategoryTag slug={article.category} />
        <h3 className={`font-serif font-bold leading-snug text-slate-900 group-hover:underline ${large ? "text-2xl sm:text-3xl" : "text-lg"}`}>
          <Link href={`/news/${article.slug}`} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h3>
        <p className={`text-slate-600 ${large ? "text-base" : "text-sm"}`}>{article.excerpt}</p>
        <p className="text-xs text-slate-500">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
        </p>
      </div>
    </article>
  );
}
