import type { Metadata } from "next";
import { KholofeloNav } from "@/components/KholofeloNav";
import { kholofelo } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: `${kholofelo.name} · Find a clinical trial`, template: `%s | ${kholofelo.name}` },
  description: `${kholofelo.name}: ${kholofelo.tagline} Search clinical trials recruiting in South Africa.`,
};

export default function KholofeloLayout({ children }: LayoutProps<"/kholofelo">) {
  return (
    <>
      <KholofeloNav />
      {children}
    </>
  );
}
