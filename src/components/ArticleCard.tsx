import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/content/articles";
import { formatDate } from "@/content/articles";
import { getCategory } from "@/content/categories";

const stampColors = {
  Breaking: "text-red-700",
  Exclusive: "text-amber-700",
  Sponsored: "text-slate-600",
} as const;

export function Stamp({ stamp, className = "" }: { stamp?: Article["stamp"]; className?: string }) {
  if (!stamp) return null;
  return <span className={`stamp ${stampColors[stamp]} ${className}`}>{stamp}</span>;
}

export function CategoryTag({ slug }: { slug: string }) {
  const cat = getCategory(slug);
  if (!cat) return null;
  return (
    <Link
      href={`/news/category/${cat.slug}`}
      className="label relative z-10 text-brand hover:underline"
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
      <Stamp stamp={article.stamp} className="absolute right-3 top-3" />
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
        <p className="label !text-[0.65rem] text-slate-500">
          <time dateTime={article.date}>{formatDate(article.date)}</time>
          {article.stamp === "Sponsored" && <> · Paid partnership</>}
        </p>
      </div>
    </article>
  );
}
