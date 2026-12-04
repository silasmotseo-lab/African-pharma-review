import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsList } from "@/components/NewsList";
import { getArticlesByCategory } from "@/content/articles";
import { categories, getCategory } from "@/content/categories";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata(props: PageProps<"/news/category/[category]">): Promise<Metadata> {
  const { category } = await props.params;
  return { title: getCategory(category)?.label ?? "News" };
}

export default async function CategoryPage(props: PageProps<"/news/category/[category]">) {
  const { category } = await props.params;
  const cat = getCategory(category);
  if (!cat) notFound();
  return <NewsList title={cat.label} articles={getArticlesByCategory(cat.slug)} activeCategory={cat.slug} />;
}
