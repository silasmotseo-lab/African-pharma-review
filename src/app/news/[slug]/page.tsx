import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { ArticleCard, ArticleImage, CategoryTag } from "@/components/ArticleCard";
import { articles, fileNo, formatDate, getAllArticles, getArticle } from "@/content/articles";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: { type: "article", title: article.title, description: article.excerpt, publishedTime: article.date },
  };
}

export default async function ArticlePage(props: PageProps<"/news/[slug]">) {
  const { slug } = await props.params;
  const article = getArticle(slug);
  if (!article) notFound();

  // Put the in-article advert after the second normal paragraph (not a subheading).
  const paragraphIndexes = article.body.flatMap((p, i) => (p.startsWith("## ") ? [] : [i]));
  const adAfterIndex = paragraphIndexes[1] ?? paragraphIndexes[0] ?? -1;
  const related = getAllArticles()
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <AdSlot slot="leaderboard" className="mb-8" />
      <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <article className="min-w-0">
          <header className="boot-in relative border border-slate-300 bg-paper p-4 sm:p-6">
            <nav aria-label="Breadcrumb" className="label flex flex-wrap gap-x-2 text-slate-500">
              <Link href="/news" className="hover:underline">{"// "}News</Link>
              <span>/</span>
              <CategoryTag slug={article.category} />
              <span>· {fileNo(article)}</span>
            </nav>
            {article.stamp && <span className="stamp absolute right-4 top-4 hidden text-stamp sm:inline-block">{article.stamp}</span>}
            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">{article.title}</h1>
            <p className="mt-3 text-lg text-slate-600">{article.excerpt}</p>
            <p className="label mt-4 border-t border-slate-300 pt-3 text-slate-500">
              By {article.author} · <time dateTime={article.date}>{formatDate(article.date)}</time>
            </p>
          </header>
          <div className="my-6">
            <ArticleImage article={article} priority />
          </div>
          <div className="prose-article max-w-[68ch]">
            {article.body.map((para, i) => (
              <div key={i}>
                {para.startsWith("## ") ? <h2>{para.slice(3)}</h2> : <p>{para}</p>}
                {i === adAfterIndex && <AdSlot slot="inArticle" className="my-8" />}
              </div>
            ))}
          </div>
        </article>
        <div>
          <div className="lg:sticky lg:top-28">
            <AdSlot slot="sidebar" />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="mt-12 border-t border-slate-200 pt-8">
          <h2 id="related" className="label mb-6 border-b border-slate-300 pb-2 text-slate-700">{"// "}More news</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
