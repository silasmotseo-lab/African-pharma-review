import type { Metadata } from "next";
import { NewsBar } from "@/components/NewsBar";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: `${site.name} · News`, template: `%s | ${site.name}` },
  description: site.tagline,
};

export default function NewsLayout({ children }: LayoutProps<"/news">) {
  return (
    <>
      <NewsBar />
      {children}
    </>
  );
}
