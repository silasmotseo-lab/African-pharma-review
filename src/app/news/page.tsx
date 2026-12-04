import type { Metadata } from "next";
import { NewsList } from "@/components/NewsList";
import { getAllArticles } from "@/content/articles";

export const metadata: Metadata = { title: "News" };

export default function NewsPage() {
  return <NewsList title="News" articles={getAllArticles()} />;
}
