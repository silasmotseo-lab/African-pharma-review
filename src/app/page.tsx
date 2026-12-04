import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { ArticleCard, NewsLog } from "@/components/ArticleCard";
import { SectionLabel } from "@/components/PageIntro";
import { getAllArticles } from "@/content/articles";
import { kholofelo } from "@/lib/site";

export default function HomePage() {
  const all = getAllArticles();
  const lead = all.find((a) => a.featured) ?? all[0];
  const rest = all.filter((a) => a.slug !== lead.slug);
  const secondary = rest.slice(0, 2);
  const latest = rest.slice(2, 8);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <AdSlot slot="leaderboard" className="mb-8" />

      <section aria-labelledby="top-stories">
        <SectionLabel>
          <span id="top-stories">Top stories</span>
        </SectionLabel>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="boot-in lg:col-span-2">
            <ArticleCard article={lead} large />
          </div>
          <div className="boot-in boot-in-2 flex flex-col gap-8">
            {secondary.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="desk-log" className="mt-12">
        <SectionLabel action={<Link href="/news" className="label text-brand hover:underline">All news ▸</Link>}>
          <span id="desk-log">News desk log</span>
        </SectionLabel>
        <NewsLog articles={all} />
      </section>

      <section className="my-12 overflow-hidden rounded-2xl bg-hope-dark text-white">
        <div className="grid gap-4 p-6 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="label flex items-center gap-2 text-amber-200">
              <span className="pulse-dot" aria-hidden="true" /> {kholofelo.name} · Recruiting now
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold sm:text-3xl">Looking for a clinical trial?</h2>
            <p className="mt-2 max-w-2xl text-white/85">{kholofelo.tagline} Search for studies recruiting near you.</p>
          </div>
          <Link href="/kholofelo" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-hope px-5 py-3 font-semibold text-white hover:brightness-110">
            Find your trial →
          </Link>
        </div>
      </section>

      <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <section aria-labelledby="latest">
          <SectionLabel>
            <span id="latest">Latest news</span>
          </SectionLabel>
          <div className="grid gap-8 sm:grid-cols-2">
            {latest.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
        <div className="lg:pt-10">
          <div className="lg:sticky lg:top-28">
            <AdSlot slot="sidebar" />
          </div>
        </div>
      </div>

      <AdSlot slot="footer" className="mt-12" />
    </div>
  );
}
